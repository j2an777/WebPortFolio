"""Generate the J2AN full-body greeting. Run Blender in background from the repository root."""
from pathlib import Path
from math import radians, sin, cos, pi
import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
(root / "output").mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 12
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = 512
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.color_mode = "RGBA"
scene.render.filepath = str(root / "public/j2an.png")
scene.world = bpy.data.worlds.new("Studio")
scene.world.color = (.46, .47, .54)
scene.view_settings.view_transform = "AgX"

def material(name, rgb, roughness=.44):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    shader = m.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = m.diffuse_color
    shader.inputs["Roughness"].default_value = roughness
    return m

skin = material("Peach", (1, .55, .32))
pink = material("Cheeks", (1, .28, .21))
hair = material("Midnight", (.023, .018, .023), .38)
ink = material("Frames", (.006, .006, .009), .27)
navy = material("Jersey", (.016, .025, .055))
milk = material("Ivory", (.94, .94, .9))
blue = material("Cobalt", (.04, .13, 1))

def ball(name, m, pos, size, tilt=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, location=pos)
    obj = bpy.context.object
    obj.name = name
    obj.scale = size
    obj.rotation_euler.y = radians(tilt)
    obj.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    return obj

def line(name, m, points, width, loop=False):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = width
    curve.bevel_resolution = 5
    curve.resolution_u = 12
    path = curve.splines.new("BEZIER")
    path.bezier_points.add(len(points)-1)
    for p, xyz in zip(path.bezier_points, points):
        p.co = xyz
        p.handle_left_type = p.handle_right_type = "AUTO"
    path.use_cyclic_u = loop
    curve.materials.append(m)
    scene.collection.objects.link(bpy.data.objects.new(name, curve))

ball("Pullover", navy, (0,0,-1.22), (.96,.62,.72))
for z in (-1.66,-1.4,-1.14,-.88):
    r = (1-((z+1.22)/.72)**2)**.5
    line("Stripe", milk, [(.96*r*cos(i*pi/10),.62*r*sin(i*pi/10),z) for i in range(20)],.044,True)
ball("Collar", navy,(0,0,-.73),(.48,.44,.23))
before_head = set(scene.objects)
ball("Face",skin,(0,0,.29),(1.17,.98,1.13))
ball("Hair",hair,(0,.18,.77),(1.27,1.02,1.08))
for s in (-1,1):
    ball("Ear",skin,(1.13*s,-.04,.12),(.235,.205,.30))
    ball("Inner ear",pink,(1.22*s,-.21,.12),(.102,.04,.151))
    ball("Temples",hair,(1.07*s,-.32,.70),(.16,.34,.52),s*8)
    ball("Blush",pink,(.73*s,-.754,.012),(.153,.047,.073))
    x = s*.484
    ball("Eye",ink,(x,-.894,.26),(.084,.066,.138))
    ball("Catchlight",milk,(x-.023,-.951,.304),(.024,.016,.027))
    line("Round glasses",ink,[(x+.405*cos(i*pi/6),-1.014+.076*s*cos(i*pi/6),.28+.36*sin(i*pi/6)) for i in range(12)],.043,True)
    line("Glasses arm",ink,[(s*.89,-.94,.33),(s*1.15,-.42,.36),(s*1.2,0,.34)],.039)
line("Bridge",ink,[(-.08,-1.09,.31),(0,-1.10,.34),(.08,-1.09,.31)],.038)
ball("Nose",skin,(0,-.978,.08),(.096,.089,.083))
line("Smile",ink,[(-.185,-.88,-.151),(0,-.857,-.241),(.185,-.88,-.151)],.03)
for x,z,w,angle in [(-.88,1.03,.29,32),(-.56,1.25,.38,46),(-.16,1.26,.39,43),(.21,1.18,.25,27),(.66,1.22,.35,-38),(.97,1.01,.21,-23)]:
    ball("Fringe",hair,(x,-.79+.29*x*x,z),(w,.32,.626),angle)

def pivot(name, origin, parts):
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=origin)
    joint = bpy.context.object
    for part in parts:
        part.parent = joint
        part.location -= Vector(origin)
    return joint

head = pivot("Neck", (0,0,-.67), set(scene.objects) - before_head)
denim = material("Denim", (.047,.072,.13))
ball("Waist",denim,(0,0,-1.89),(.77,.53,.42))
for side in (-1,1):
    x = .415*side
    ball("Trouser",denim,(x,0,-2.32),(.37,.445,.73),-side*4)
    ball("Hem",denim,(x,-.02,-2.75),(.36,.44,.16))
    ball("Sneaker",milk,(x,-.15,-3.015),(.414,.61,.27))
    ball("Sole",blue,(x,-.17,-3.155),(.425,.62,.14))
    ball("Tongue",blue,(x,-.525,-2.92),(.186,.166,.11))
    ball("Shoulder",navy,(side*.87,0,-1.256),(.296,.35,.49),side*-32)
ball("Left cuff",blue,(-1.055,-.072,-1.62),(.256,.292,.17),-10)
ball("Left hand",skin,(-1.09,-.088,-1.858),(.215,.23,.272))
ball("Left thumb",skin,(-.95,-.26,-1.81),(.099,.097,.135),25)

# Start with the forearm upright. Rotate the hand separately at the wrist.
before_arm = set(scene.objects)
ball("Sleeve",navy,(1.02,-.34,-1.23),(.238,.265,.422))
ball("Cuff",blue,(1.02,-.34,-.98),(.241,.253,.129))
before_hand = set(scene.objects)
ball("Palm",skin,(1.02,-.355,-.765),(.261,.146,.259))
for x,z,a in [(.83,-.58,-18),(.99,-.49,-4),(1.13,-.50,10),(1.26,-.59,23)]:
    ball("Finger",skin,(x,-.355,z),(.081,.092,.196),a)
ball("Thumb",skin,(.796,-.45,-.794),(.1,.113,.202),-47)
wrist = pivot("Wrist", (1.02,-.34,-.96), set(scene.objects) - before_hand)
arm = pivot("Elbow", (1.02,-.34,-1.44),
            [o for o in set(scene.objects) - before_arm if not o.parent])

scene.frame_start, scene.frame_end = 1, 33
scene.render.fps = 24
for frame, elbow, hand, nod in [
    (1,176,0,0), (4,128,14,3), (8,24,8,-4), (11,9,-15,-6),
    (15,35,14,-4), (19,9,-15,-5), (23,35,14,-4), (26,18,-8,-3),
    (30,128,-13,2), (33,176,0,0)
]:
    for joint, angle in [(arm, elbow), (wrist, hand), (head, nod)]:
        joint.rotation_euler.y = radians(angle)
        joint.keyframe_insert(data_path="rotation_euler", frame=frame)

def aim(obj, target=(0,0,0)):
    obj.rotation_euler = (Vector(target)-obj.location).to_track_quat("-Z","Y").to_euler()

for xyz, energy, size in [((-4,-5,6),780,5),((4,-4,2),320,4),((2,3,5),910,3)]:
    bpy.ops.object.light_add(type="AREA",location=xyz)
    light = bpy.context.object
    light.data.energy = energy
    light.data.size = size
    aim(light)
bpy.ops.object.camera_add(location=(-1.6,-12,1.4))
scene.camera = bpy.context.object
scene.camera.data.type = "ORTHO"
scene.camera.data.ortho_scale = 5.55
aim(scene.camera,(.24,0,-.70))
scene.render.resolution_x, scene.render.resolution_y = 256, 320
scene.render.filepath = str(root / "output/wave-")
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(root / "output/j2an.blend"))
bpy.ops.render.render(animation=True)
