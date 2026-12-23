# Makes a light copy of a huge sculpted model for crowds: few triangles, fresh texture layout, all detail baked from the original.
# blender -b --python tools/bake-light.py -- <in.glb> <out.glb> <triangles> <picture size> [wrap: skin fineness, for models made of loose shells]
import bpy, sys, time, math
src, out, faces, size, *wrap = sys.argv[sys.argv.index('--') + 1:]; faces = int(faces); size = int(size); t0 = time.time()
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src)
hi = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.polygons)); bpy.context.view_layer.objects.active = hi
for o in bpy.data.objects: o.select_set(o == hi)
bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
lo = hi.copy(); lo.data = hi.data.copy(); bpy.context.collection.objects.link(lo); hi.select_set(False); lo.select_set(True); bpy.context.view_layer.objects.active = lo
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.mesh.customdata_custom_splitnormals_clear() if lo.data.has_custom_normals else None; bpy.ops.object.mode_set(mode='OBJECT')
if wrap: lo.data.remesh_voxel_size = max(lo.dimensions) / float(wrap[0]); bpy.ops.object.voxel_remesh()
d = lo.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, faces / len(lo.data.polygons)); bpy.ops.object.modifier_apply(modifier='d')
if len(lo.data.polygons) > faces * 1.3: # too many loose strands to thin out: wrap them in one skin first
    lo.data.remesh_voxel_size = max(lo.dimensions) / 110; bpy.ops.object.voxel_remesh(); d = lo.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, faces / len(lo.data.polygons)); bpy.ops.object.modifier_apply(modifier='d')
while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
lo.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT'); lo.data.polygons.foreach_set('use_smooth', [True] * len(lo.data.polygons))
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.device = 'CPU'; b = sc.render.bake; b.use_selected_to_active = True; b.margin = 8; r = max(lo.dimensions); b.cage_extrusion = r * .012; b.max_ray_distance = r * .04
hm = hi.data.materials[0]; nt = hm.node_tree; bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); outn = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); em = nt.nodes.new('ShaderNodeEmission'); cb = nt.nodes.new('ShaderNodeCombineColor'); cb.inputs[0].default_value = 1
def link(a, bb): nt.links.new(a, bb)
def src_of(name): s = bs.inputs[name]; return s.links[0].from_socket if s.links else None
for i, nme in ((1, 'Roughness'), (2, 'Metallic')):
    s = src_of(nme)
    if s: link(s, cb.inputs[i])
    else: cb.inputs[i].default_value = bs.inputs[nme].default_value
base = src_of('Base Color'); lm = bpy.data.materials.new('light'); lm.use_nodes = True; lo.data.materials.clear(); lo.data.materials.append(lm); ln = lm.node_tree; lb = next(n for n in ln.nodes if n.type == 'BSDF_PRINCIPLED'); im = {}
hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active = lo
def bake(name, kind, colour, sock=None):
    img = bpy.data.images.new(name, size, size); img.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'; n = ln.nodes.new('ShaderNodeTexImage'); n.image = img; ln.nodes.active = n; im[name] = n
    if kind == 'EMIT': link(sock, em.inputs[0]); link(em.outputs[0], outn.inputs[0]); bpy.ops.object.bake(type='EMIT')
    else: link(bs.outputs[0], outn.inputs[0]); bpy.ops.object.bake(type='NORMAL', normal_space='OBJECT', normal_r='POS_X', normal_g='POS_Z', normal_b='NEG_Y')
    img.pack()
bake('colour', 'EMIT', True, base); bake('orm', 'EMIT', False, cb.outputs[0]); bake('normal', 'NORMAL', False)
ln.links.new(im['colour'].outputs[0], lb.inputs['Base Color']); sp = ln.nodes.new('ShaderNodeSeparateColor'); ln.links.new(im['orm'].outputs[0], sp.inputs[0]); ln.links.new(sp.outputs[1], lb.inputs['Roughness']); ln.links.new(sp.outputs[2], lb.inputs['Metallic']); nm = ln.nodes.new('ShaderNodeNormalMap'); ln.links.new(im['normal'].outputs[0], nm.inputs[1]); ln.links.new(nm.outputs[0], lb.inputs['Normal'])
hi.select_set(False); bpy.ops.export_scene.gltf(filepath=out, use_selection=True, export_normals=True); print('LIGHT', out.split('/')[-1], len(lo.data.polygons), 'triangles', round(time.time() - t0), 's')
