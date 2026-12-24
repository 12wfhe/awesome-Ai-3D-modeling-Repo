# Awesome AI 3D Modeling

A curated directory of public projects for AI-assisted 3D modeling, parametric CAD, 3D generation, and scene reconstruction. It also covers integrations for 3D editors and engines, along with tools for rigging and animation.

**[Open the interactive directory](https://12wfhe.github.io/awesome-Ai-3D-modeling-Repo/)** · [中文版](https://12wfhe.github.io/awesome-Ai-3D-modeling-Repo/?lang=zh) · [Standalone HTML file](doc/ai-3d-modeling-repos.html)

The web directory supports English and Simplified Chinese, full-text search, category and year filters, and card and list views. For offline browsing, download the standalone HTML file and open it in your browser.

[![Directory screenshot showing the project overview, search bar, and category filters](doc/media/directory-preview.png)](https://12wfhe.github.io/awesome-Ai-3D-modeling-Repo/)

<details>
<summary>Watch the directory scroll</summary>

[![Scroll-through preview of the filters, headless 3D engines, CAD tools, and 3D generation projects](doc/media/directory-scroll.gif)](https://12wfhe.github.io/awesome-Ai-3D-modeling-Repo/)

</details>

<!-- catalog:start -->
## Contents

- [Headless 3D engines](#headless-3d-engines)
- [Agentic CAD and text-to-CAD](#agentic-cad-and-text-to-cad)
- [3D generation](#3d-generation)
- [3D reconstruction](#3d-reconstruction)
- [Web 3D](#web-3d)
- [Blender and AI](#blender-and-ai)
- [Rhino, FreeCAD, and game engines](#rhino-freecad-and-game-engines)
- [Rigging, animation, and part segmentation](#rigging-animation-and-part-segmentation)
- [Local studios and ComfyUI](#local-studios-and-comfyui)
- [Related lists and benchmarks](#related-lists-and-benchmarks)

## Headless 3D engines

Scriptable geometry engines and command-line or MCP tools for AI agents.

- [Bob](<https://github.com/Bndrwe/bob>) - Single-file (~1.16 MB, zero-dependency) modeling, lighting, and rendering engine for AI agents compatible with Sculta-Pipe. Returns watertightness, hole count, volume, and near-touch gap checks for self-correction, exporting meshes, PNGs, GIFs, and videos.
- [Crucible](<https://github.com/codepawl/crucible>) - Open WebGL2/WebGPU lightweight 3D modeling engine and MCP server tailored for AI agents, emphasizing an iterative inspect-before-edit workflow.
- [Kiln (.kx.js Voxel/Low-Poly)](<https://github.com/uilianks/kiln>) - Code-driven low-poly and voxel game asset engine using a .kx.js DSL, outputting GLB models with lights, agent-readable 4-view previews, and a live browser viewer.
- [Kiln (3D Printing Fleet MCP)](<https://github.com/codeofaxel/Kiln>) - End-to-end FDM 3D printing MCP and CLI exposing tools to model, branch/merge versions, slice (OrcaSlicer, PrusaSlicer, Bambu Studio), and dispatch jobs to Bambu Lab, Prusa, Klipper, and OctoPrint fleets.
- [KILN (Implicit DSL)](<https://github.com/lukasgolino/KILN>) - Keyed Implicit Language & Notation—allows agents to blend clay-like implicit shapes as text to produce stylized, rigged, animated game assets, terrains, GLB files, and Godot 4 scenes without a GPU or Blender.
- [Kiln (InstruktLabs)](<https://github.com/instruktlabs/kiln>) - Local MIT-licensed MCP server, CLI, and SDK where agents write JavaScript geometry scripts, inspect multi-view renders and structural checks, preserve source revisions, and export GLB.
- [Sculta](<https://github.com/wrong-nebula/sculta>) - Pure-Rust (~1.2–1.8 MB) headless 3D modeling engine and MCP server for AI agents. Uses the declarative Sculta-Pipe DSL with watertight B-Rep/polyhedral booleans, inline spatial assertions, and 20-format conversion (STEP, 3MF, GLB, SVG, DXF).
- [SimpleCADAPI](<https://github.com/PhySpace/SimpleCADAPI>) - Agent-native parametric CAD SDK built on native C++ OpenCASCADE (artifact of CADIR). Supports functional cell-based incremental recomputation, stable semantic geometry selectors, and low-token skill routing.

## Agentic CAD and text-to-CAD

Parametric modeling, text-to-CAD tools, and engineering workflows.

- [AgentCAD (2D DXF/DWG)](<https://github.com/lizaixi01/AgentCAD>) - Specialized 2D engineering drawing agent runtime built on ezdxf with 71 typed MCP operations, checkpoints, diffs, independent validation, and a live viewer for STEP/FCStd/STL workspace files.
- [AgentCAD (FreeCAD Rust MCP)](<https://github.com/Getopir/AgentCAD>) - Agent-oriented CAD platform orchestrating headless and GUI FreeCAD workers through a Rust MCP gateway and intermediate representation (CAD-IR).
- [AgentCAD (jdilla1277)](<https://github.com/jdilla1277/agentcad>) - CLI and MCP server enforcing a disciplined Inspect → Specify → Build → Validate → Deliver engineering workflow. Exports STEP/STL/GLB/OBJ, renders multi-view PNGs, measures features, and diffs versions.
- [AgentCAD (n3r)](<https://github.com/n3r/AgentCAD>) - Browser UI + agentic CAD workbench with built-in COTS parts (ISO fasteners, DIN bearings, 2020/3030 extrusions), 30 engineering material specs, assembly mates, semantic git branching, DXF/SVG drawings, and linear-static FEM.
- [build123d-mcp](<https://github.com/pzfreo/build123d-mcp>) - Minimalist MCP server outputting clean Python build123d scripts and industry-standard STEP files; benchmarked as the most token-efficient CAD MCP in awesome-3d-skills tests.
- [CADAM](<https://github.com/Adam-CAD/CADAM>) - Open-source browser-based Text-to-CAD web app powered by OpenSCAD WebAssembly and BOSL2. Accepts natural language and reference images, auto-extracts interactive dimension sliders, and exports STL, SCAD, and DXF.
- [OpenCADHarness](<https://github.com/Ericcsr/AgentCAD>) - Multi-agent natural-language-to-CadQuery pipeline (architect + per-part designers) with Tk/VTK studio, STEP/STL/URDF export, and compile-time collision and weld-contact verification.
- [OpenSCAD-MCP-Server](<https://github.com/jhacksman/OpenSCAD-MCP-Server>) - Headless MIT-licensed MCP server (stdio, HTTP, Docker, no GPU needed) that compiles OpenSCAD scripts, returns visual PNG previews, and exports .scad, .stl, .csg, and .3mf files.
- [ProCAD](<https://github.com/BoYuanVisionary/Pro-CAD>) - Proactive two-agent Text-to-CAD system (Clarifier + Coder) that detects ambiguous or conflicting design specs and asks targeted clarifying questions before synthesizing executable CadQuery code.
- [text-to-cad](<https://github.com/earthtojake/text-to-cad>) - Full-featured agent plugin generating build123d/OpenCASCADE assemblies, implicit SDFs, and KiCad PCBs. Includes manufacturability checks, CalculiX stress analysis, dimensioned PDF drawings, URDF/MJCF robotics export, and slicer integration.
- [Text-to-CadQuery](<https://github.com/Text-to-CadQuery/Text-to-CadQuery>) - Deterministic cad\_vec-to-CadQuery pipeline, 175k-sample dataset, and fine-tuned LLM code translating text descriptions directly into readable, editable Python CadQuery scripts and STEP solids.
- [Text2CAD](<https://github.com/SadilKhan/Text2CAD>) - Foundational NeurIPS 2024 research benchmark, dataset, and transformer framework for generating sequential parametric CAD models from beginner-to-expert text prompts.

## 3D generation

Models that generate meshes, textures, parts, or 3D worlds from text, images, or sketches.

- [DetailGen3D](<https://github.com/VAST-AI-Research/DetailGen3D>) - 3DV 2026 data-dependent flow refinement model that takes coarse meshes (from TripoSR, InstantMesh, etc.) plus a reference image and synthesizes crisp, high-frequency geometric surface details.
- [Direct3D-S2](<https://github.com/DreamTechAI/Direct3D-S2>) - NeurIPS 2025 gigascale 3D generation framework built on Spatial Sparse Attention (SSA), delivering major speedups over FlashAttention-2 for high-resolution 3D shape generation.
- [Hi3DGen (Stable3DGen)](<https://github.com/Stable-X/Hi3DGen>) - High-fidelity image-to-3D geometry generator using normal-map bridging, refactored to eliminate NVIDIA-only dependencies (kaolin/nvdiffrast/flexicubes) for clean commercial MIT deployment.
- [Hunyuan3D-2](<https://github.com/Tencent-Hunyuan/Hunyuan3D-2>) - Tencent's widely adopted 3D diffusion ecosystem (~16.1k stars, Jan 2025) featuring decoupled shape/texture models, multi-view inputs, lightweight 2mini variants (6 GB VRAM), local API server, and Blender add-on.
- [Hunyuan3D-2.1](<https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1>) - Tencent's fully open-weight and open-training-code image-to-3D release (Jun 2025), pairing Hunyuan3D-Shape (3.3B) with physics-grounded Hunyuan3D-Paint (2B) for photorealistic PBR assets.
- [Hunyuan3D-Omni](<https://github.com/Tencent-Hunyuan/Hunyuan3D-Omni>) - Unified controllable 3D generation framework extending Hunyuan3D-2.1 with multi-modal conditioning over 3D bounding boxes, human skeletal poses, point clouds, and voxel grids.
- [Hunyuan3D-Part](<https://github.com/Tencent-Hunyuan/Hunyuan3D-Part>) - Two-stage 3D part segmentation and generation pipeline pairing P3-SAM part detection with X-Part to decompose scanned or AI-generated meshes into complete, editable semantic parts.
- [HunyuanWorld-1.0](<https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0>) - Tencent's open-source 3D world generation framework (Jul 2025) combining panoramic proxy synthesis, semantic layering, and hierarchical 3D meshing to create explorable 360° interactive 3D worlds.
- [InstantMesh](<https://github.com/TencentARC/InstantMesh>) - Popular feed-forward single-image 3D mesh generator from Tencent ARC combining Zero123++ multi-view diffusion with a sparse-view Large Reconstruction Model (LRM) and FlexiCubes meshing.
- [LGM (Large Multi-View Gaussian Model)](<https://github.com/3DTopia/LGM>) - ECCV 2024 Oral feed-forward U-Net generating high-resolution 3D Gaussians and textured meshes from text or single images in ~5 seconds by fusing multi-view diffusion outputs.
- [MeshAnything](<https://github.com/buaacyw/MeshAnything>) - ICLR 2025 autoregressive transformer converting point clouds or dense meshes into clean, artist-created low-poly meshes with sharp edge flow (points to MeshAnythingV2 supporting up to 1,600 faces).
- [MIDI-3D](<https://github.com/VAST-AI-Research/MIDI-3D>) - Multi-instance 3D diffusion model from VAST AI Research that generates multiple interacting 3D objects simultaneously with coherent spatial relationships from a single scene image.
- [PartCrafter](<https://github.com/wgsxm/PartCrafter>) - NeurIPS 2025 compositional latent diffusion transformer generating multiple distinct, editable 3D parts or full multi-object room scenes in one shot from a single RGB image (runs on 8 GB+ VRAM).
- [Roblox Cube](<https://github.com/Roblox/cube>) - Roblox's open foundation model for 3D intelligence (launched Mar 2025, updated to v0.5 & CubePart). Combines a 3D shape tokenizer with an autoregressive text-to-shape generator trained on millions of 3D assets.
- [SAM 3D Objects](<https://github.com/facebookresearch/sam-3d-objects>) - Meta's promptable single- or multi-object 3D generator (Nov 2025) turning masked objects in cluttered real-world scenes into posed, textured 3D meshes and splats with scene-aligned layout optimization.
- [Step1X-3D](<https://github.com/stepfun-ai/Step1X-3D>) - StepFun's Apache-2.0 open 3D asset generation suite (May 2025) releasing both geometry and texture synthesis inference and training code with LoRA fine-tuning support.
- [threestudio](<https://github.com/threestudio-project/threestudio>) - Classic unified PyTorch framework for 3D content creation from text, single images, and few-shot images—implementing DreamFusion, ProlificDreamer, Magic3D, MVDream, Fantasia3D, and Zero123.
- [TRELLIS (v1)](<https://github.com/microsoft/TRELLIS>) - CVPR 2025 Spotlight structured 3D latent model from Microsoft (~14.7k stars). Supports both text and image prompts and decodes into meshes, 3D Gaussian Splats, or Radiance Fields.
- [TRELLIS.2](<https://github.com/microsoft/TRELLIS.2>) - Microsoft's 4B-parameter O-Voxel image-to-3D foundation model (Dec 2025, MIT). Handles arbitrary/open topology and generates full PBR materials (base color, roughness, metallic, opacity) up to 1536³ resolution.
- [TripoSF (SparseFlex)](<https://github.com/VAST-AI-Research/TripoSF>) - ICCV 2025 SparseFlex sparse-voxel VAE enabling ultra-high-resolution (up to 1024³) 3D shape modeling with arbitrary topology, sharp edges, open surfaces (cloth/leaves), and complex interiors.
- [TripoSG](<https://github.com/VAST-AI-Research/TripoSG>) - VAST/Tripo's 1.5B-parameter rectified flow transformer trained on 2M Image-SDF pairs (Mar 2025), plus TripoSG-scribble for rapid scribble+prompt 3D shape prototyping.
- [TripoSplat](<https://github.com/VAST-AI-Research/TripoSplat>) - SIGGRAPH 2026 single-image-to-3D Gaussian Splatting generator by Tripo AI with learned density control and a user-controllable splat budget for game and AR/VR pipelines.

## 3D reconstruction

Gaussian splatting, NeRF, photogrammetry, structure from motion, and feed-forward geometry.

- [2D Gaussian Splatting (2DGS)](<https://github.com/hbb1/2d-gaussian-splatting>) - SIGGRAPH 2024 geometrically accurate radiance field reconstruction replacing 3D ellipsoids with perspective-accurate 2D oriented disks (surfels) and bounded/unbounded TSDF mesh extraction.
- [3D Gaussian Splatting (Official)](<https://github.com/graphdeco-inria/gaussian-splatting>) - The landmark SIGGRAPH 2023 reference implementation from Inria for 3D Gaussian Splatting—reconstructing real-time photorealistic radiance fields directly from COLMAP SfM camera sets.
- [3DGRUT](<https://github.com/nv-tlabs/3dgrut>) - NVIDIA's ray-tracing (3DGRT, SIGGRAPH Asia '24) and hybrid rasterization (3DGUT, CVPR '25) Gaussian particle framework—supporting distorted cameras, Neural Harmonic Textures (v2.0), and USD/PLY/NuRec export.
- [COLMAP](<https://github.com/colmap/colmap>) - The gold-standard open-source Structure-from-Motion (SfM) and Multi-View Stereo (MVS) reconstruction pipeline—now also integrating GLOMAP global SfM, PyCOLMAP Python bindings, and CUDA/ROCm acceleration.
- [DeOcc-1-to-3](<https://github.com/Quyans/DeOcc123>) - AAAI 2025 occlusion-aware single-image 3D reconstruction framework that first synthesizes six structure-consistent de-occluded views via self-supervised multi-view diffusion.
- [DUSt3R](<https://github.com/naver/dust3r>) - CVPR 2024 paradigm-shifting dense 3D reconstruction model from Naver Labs Europe that regresses aligned 3D pointmaps directly from uncalibrated, unposed RGB image pairs without classical SfM.
- [GLOMAP](<https://github.com/colmap/glomap>) - ECCV 2024 Global Structure-from-Motion pipeline from the COLMAP authors achieving incremental-SfM accuracy at orders-of-magnitude higher speed (now integrated into COLMAP core; see also GLUEMAP).
- [GLUEMAP](<https://github.com/colmap/gluemap>) - Next-generation SfM framework from the COLMAP organization fusing classical global Structure-from-Motion optimization with modern feed-forward neural 3D reconstruction priors.
- [gsplat](<https://github.com/nerfstudio-project/gsplat>) - Foundational open-source CUDA-accelerated 3D Gaussian Splatting rasterization library from the Nerfstudio ecosystem—up to 4x lower VRAM with 2DGS, 3DGUT, MCMC, and fast inference support.
- [HunyuanWorld-Mirror](<https://github.com/Tencent-Hunyuan/HunyuanWorld-Mirror>) - ICML 2026 fast universal 3D reconstruction foundation model from Tencent Hunyuan tackling versatile multi-view and scene-scale 3D geometry reconstruction tasks.
- [Instant-NGP](<https://github.com/NVlabs/instant-ngp>) - NVIDIA's lightning-fast neural graphics primitives engine training NeRF and neural SDF 3D reconstructions in seconds using multiresolution hash encoding (tiny-cuda-nn), complete with interactive GUI and mesh export.
- [LingBot-Map](<https://github.com/Robbyant/lingbot-map>) - ECCV 2026 Best Paper Award candidate feed-forward Geometric Context Transformer for streaming 3D reconstruction across thousands of video frames using paged FlashInfer KV caches (with LingBot-Map 2.0).
- [MapAnything](<https://github.com/facebookresearch/map-anything>) - Meta's universal feed-forward metric 3D reconstruction framework supporting flexible image + optional geometric inputs, COLMAP/GSplat export, and plug-and-play comparison across VGGT, DUSt3R, MASt3R, and Pi3-X.
- [MASt3R](<https://github.com/naver/mast3r>) - Matching And Stereo 3D Reconstruction by Naver Labs—grounding image matching in 3D via DUSt3R to produce metric-scale dense pointmaps, robust pixel correspondences, and wide-baseline camera poses.
- [Meshroom (AliceVision)](<https://github.com/alicevision/Meshroom>) - Open-source node-based photogrammetry and 3D reconstruction studio powered by AliceVision—now bundling AI segmentation, monocular depth, RoMa dense matching, and 3D Gaussian Splatting (MrGSplat) plugins.
- [Nerfstudio](<https://github.com/nerfstudio-project/nerfstudio>) - Modular, collaboration-friendly PyTorch studio unifying NeRF (nerfacto), 3D Gaussian Splatting (splatfacto), live web viewer, camera-path video rendering, and point-cloud/mesh export.
- [SPAR3D](<https://github.com/Stability-AI/stable-point-aware-3d>) - Stability AI's two-stage Stable Point-Aware Reconstruction (Jan 2025) generating an editable 3D point cloud from a single image to resolve occluded backside geometry before fast mesh and material reconstruction.
- [Stable Fast 3D (SF3D)](<https://github.com/Stability-AI/stable-fast-3d>) - Stability AI's ultra-fast single-image 3D mesh reconstruction model (~0.5s) extending TripoSR with automatic UV unwrapping, illumination disentanglement (delighting), and predicted PBR material parameters.
- [SuGaR](<https://github.com/Anttwo/SuGaR>) - CVPR 2024 Surface-Aligned Gaussian Splatting regularizing 3D Gaussians onto scene surfaces to extract clean, editable, UV-textured triangle meshes directly from Gaussian Splatting captures.
- [TripoSR](<https://github.com/VAST-AI-Research/TripoSR>) - Fast feed-forward single-image 3D object reconstruction model by VAST & Stability AI (Mar 2024, MIT). Reconstructs textured meshes in under 1 second on GPU with low VRAM (~6 GB) and CPU fallback.
- [VGGT](<https://github.com/facebookresearch/vggt>) - CVPR 2025 Best Paper Award Visual Geometry Grounded Transformer from Meta/Oxford. Directly infers camera intrinsics/extrinsics, depth, point maps, and 3D point tracks from 1 to hundreds of views in under 1 second.
- [Wonder3D / Wonder3D++](<https://github.com/xxlong0/Wonder3D>) - Single-image-to-3D reconstruction using cross-domain diffusion to jointly synthesize consistent multi-view color images and normal maps before fast normal-fusion meshing.
- [π³ (Pi3 / Pi3X)](<https://github.com/yyfz/Pi3>) - ICLR 2026 permutation-equivariant visual geometry model (upgraded to Pi3X in Dec 2025) reconstructing camera poses and dense point maps from unordered image sets or videos without needing a fixed reference frame.

## Web 3D

Tools and agent skills for browser-based 3D with Three.js or WebGPU.

- [img2threejs](<https://github.com/img2threejs/img2threejs>) - Turns a reference image into a clean procedural THREE.Group factory composed of Three.js primitives and procedural materials—ideal for lightweight props and mechanical models.
- [threejs-game-skills](<https://github.com/majidmanzarpour/threejs-game-skills>) - Richer Web 3D game-scene authoring skill pack emphasizing lighting, interior detail, and reusable .glb asset exports.
- [threejs-skills](<https://github.com/cloudai-x/threejs-skills>) - Fast, self-contained Three.js scene authoring skill pack for coding agents—ranked fastest overall in the awesome-3d-skills benchmark, outputting ready-to-open browser scenes.
- [v2fun-ai-3d](<https://github.com/V2Fun-Research/v2fun-ai-3d>) - Hybrid workflow combining neural AI-generated 3D meshes with procedural Three.js scene assembly and GLB export.
- [webgpu-claude-skill](<https://github.com/dgreenheck/webgpu-claude-skill>) - Specialized Claude skill focused on modern WebGPU pipelines and Three.js Shading Language (TSL) node materials.

## Blender and AI

MCP servers, plugins, and agent skills for modeling, shading, rigging, and rendering in Blender.

- [arjun988/blender-skills](<https://github.com/arjun988/blender-skills>) - Collection of 94 specialist Blender production skills spanning blockout to game-engine export, executed over Blender MCP inside Cursor, Claude Code, Kiro, and Codex.
- [Blender Lab MCP Server](<https://www.blender.org/lab/mcp-server/>) - Official Blender Foundation Lab MCP server (Blender 5.1+), powering the official Claude Blender connector with structured scene inspection, documentation lookup, debugging, and script authoring.
- [blender-game-skills](<https://github.com/majidmanzarpour/blender-game-skills>) - Agent skill suite driving Blender from concept art to game-ready rigged, textured, and exported assets.
- [blender-kiln](<https://github.com/elithril/blender-kiln>) - Focused agent skill pack guiding LLMs to build clean, well-proportioned Blender object geometry without messy topology.
- [Blenderwright](<https://github.com/HoldMyBeer-gg/blenderwright>) - Safety-conscious Blender MCP server exposing structured typed tools over local sockets with arbitrary raw Python execution disabled by default.
- [cc-blender-skill](<https://github.com/RobLe3/cc-blender-skill>) - Multi-stage Claude Code Blender skill structuring modeling, procedural PBR materials, lighting composition, and look-dev rendering passes.
- [EL4CTEO/blender-skills](<https://github.com/EL4CTEO/blender-skills>) - 28 battle-tested Agent Skills verified in live Blender 5.3 workflows covering modeling, UVs, PBR texturing, baking, rigging, animation, rendering, and export.
- [MCP for Blender](<https://github.com/ahujasid/mcp-for-blender>) - The pioneering and most popular community Blender MCP plugin (~40.5k stars). Connects Claude, Codex, Cursor, or Gemini CLI directly to a live Blender session with Python execution, viewport screenshots, and PolyHaven/Sketchfab integration.
- [MifBlender](<https://github.com/mifsopo1/MifBlender>) - Extensive Blender MCP server offering 741 typed tools over local sockets for fine-grained scene, mesh, modifier, shading, and animation control.
- [rust-blender-mcp](<https://github.com/EL4CTEO/rust-blender-mcp>) - High-performance Blender MCP server written in Rust exposing 21 typed tools with ~20x faster tool calls, batch execution, and transactional rollback support.
- [Scenario for Blender](<https://github.com/scenario-labs/blender-plugin>) - GPL-3.0 Blender 5.0+ extension pairing in-viewport AI image, video, 3D mesh, and PBR texture generation with a built-in local MCP server for agents.

## Rhino, FreeCAD, and game engines

AI integrations for Rhino, Grasshopper, FreeCAD, Unity, and Godot.

- [FreeCAD MCP](<https://github.com/neka-nat/freecad-mcp>) - Popular MIT-licensed MCP server (~3.6k stars) enabling AI agents to create and edit true parametric CAD parts inside FreeCAD, execute Python macros, and inspect viewport screenshots.
- [Godot AI](<https://github.com/hi-godot/godot-ai>) - Production-grade open-source MCP server and plugin for the Godot Engine (from the creators of MCP for Unity), letting agents build scenes, edit GDScript, connect signals, and run tests.
- [MCP for Unity](<https://github.com/CoplayDev/unity-mcp>) - Widely adopted MIT-licensed bridge (~15.6k+ stars) connecting LLMs to the Unity Editor with 48 MCP tools for scene hierarchies, C# scripts, Roslyn validation, asset creation, testing, and multi-instance routing.
- [RhinoMCP](<https://github.com/jingcheng-chen/rhinomcp>) - Connects Rhino 8 (.NET 8 on Windows/macOS) and Grasshopper to AI agents via MCP with 70+ tools for NURBS geometry, Grasshopper definitions, viewport capture, and Python/C# scripting.

## Rigging, animation, and part segmentation

Tools to add skeletons, skin meshes, retarget motion, or split models into parts.

- [AniGen](<https://github.com/VAST-AI-Research/AniGen>) - SIGGRAPH 2026 unified S³ Fields (Shape, Skeleton, Skinning) model that turns a single image directly into an animate-ready 3D asset with mesh, skeleton, and smooth skinning weights.
- [HoloPart](<https://github.com/VAST-AI-Research/HoloPart>) - Generative 3D part amodal segmentation framework built on TripoSG that decomposes a segmented mesh and completes occluded interiors into distinct, watertight semantic parts.
- [RigMo](<https://github.com/haoz19/RigMo>) - CVPR 2026 generative animation framework jointly discovering Gaussian bone rigs, skinning weights, and motion dynamics directly from raw mesh sequences without manual skeleton annotations.
- [UniRig](<https://github.com/VAST-AI-Research/UniRig>) - SIGGRAPH 2025 unified auto-rigging framework predicting valid skeleton trees and per-vertex skinning weights across humans, animals, and objects (also links to successor SkinTokens).

## Local studios and ComfyUI

Desktop apps and ComfyUI extensions for local 3D generation, texturing, and rigging.

- [AssetFurnace (image-to-3dlab)](<https://github.com/Bingeljell/image-to-3dlab>) - All-in-one local 3D studio and MCP server turning prompts or images into textured, auto-rigged, animated characters (TRELLIS.2, Hunyuan3D, SF3D, SkinTokens) on NVIDIA, AMD ROCm, and Apple Silicon.
- [AstraForge](<https://github.com/Snodrod/AstraForge>) - Local game-asset studio with MCP support exporting rigged, animated assets and ready-to-import packages for Godot, Unity, Unreal Engine, and Bevy.
- [ComfyUI-3D-Pack](<https://github.com/MrForExample/ComfyUI-3D-Pack>) - Extensive ComfyUI node suite bringing mesh generation, part segmentation, UV texturing, NeRF, and 3D Gaussian Splatting (InstantMesh, TripoSR, Unique3D, PartCrafter, etc.) into node graphs.
- [ComfyUI-Hunyuan3D-2.1](<https://github.com/visualbruno/ComfyUI-Hunyuan3d-2-1>) - Actively maintained ComfyUI custom-node wrapper dedicated to running Hunyuan3D 2.1 shape and full PBR texture pipelines cleanly.
- [Modly](<https://github.com/lightningpixel/modly>) - Cross-platform local desktop app (Windows, Linux, Apple Silicon) running image-to-3D models via installable GitHub extensions including Hunyuan3D Mini, TripoSG, and TRELLIS.2 GGUF.

## Related lists and benchmarks

Catalogs and benchmarks for exploring AI 3D projects, skills, and datasets.

- [Awesome-3D-Generative-AI-Spatial-Modeling](<https://github.com/ishandutta2007/Awesome-3D-Generative-AI-Spatial-Modeling>) - English curated list spanning generative 3D modeling, spatial intelligence, neural reconstruction, and open-source spatial frameworks.
- [awesome-3D-Generative-Models](<https://github.com/wendashi/awesome-3D-Generative-Models>) - Up-to-date tracker of neural 3D generative foundation models, mesh retopology, UV unwrapping, PBR texturing, rigging, and world models (covering TRELLIS.2, MegaParts, HY-World, etc.).
- [awesome-3d-skills](<https://github.com/zhuyansen/awesome-3d-skills>) - Directory of 249 security-graded MCP servers and agent skills across Blender, Unity, Godot, Unreal, CAD, and Three.js—complete with side-by-side API cost, render time, and visual quality benchmarks.
- [awesome-aec-mcp](<https://github.com/Daviidro/awesome-aec-mcp>) - Focused directory cataloging Model Context Protocol (MCP) servers for Architecture, Engineering, Construction (AEC), BIM, and CAD tools.
- [awesome-ai-3d](<https://github.com/DU8866-nice/awesome-ai-3d>) - Chinese-maintained catalog of ~69 AI × 3D open-source tools organized by agent engines, Blender × AI, CAD, image-to-3D, rigging, and benchmarks—with warnings flagging phishing/fake repos.
- [awesome-ai-archviz](<https://github.com/QuantGeekDev/awesome-ai-archviz>) - Curated collection of open-source AI rendering, modeling, and MCP tools geared specifically toward architectural visualization workflows.
- [Awesome-Text-to-3D](<https://github.com/yyeboah/Awesome-Text-to-3D>) - Long-running academic index of 560+ Text-to-3D and Diffusion-to-3D works (with Semantic Scholar citation counts) spanning X-to-3D, 3D editing, avatars, dynamic content, and world models.
<!-- catalog:end -->

## Contributing

Project suggestions and corrections are welcome. See the [contribution guide](CONTRIBUTING.md) for what to include and how to update the catalog.

Inspired by [Awesome](https://github.com/sindresorhus/awesome).
