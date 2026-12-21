Use this module for scripting in Unity, Unreal, Godot or other engines, and for performance.

## Scripts
- Unity (C#): MonoBehaviour lifecycle (Awake, Start, Update, FixedUpdate for physics), serialized fields for tuning, ScriptableObjects for data, new Input System if the project uses it.
- Unreal: Blueprints for gameplay iteration, C++ for systems and performance; components, GameMode / PlayerController roles.
- Godot: nodes and scenes, signals for communication, _process vs _physics_process, @export variables.
- Keep scripts small and focused; expose tuning values to the editor.

## Common systems
Player controller (with coyote time and input buffering for platformers), enemy AI (state machine: idle, patrol, chase, attack; navigation mesh for pathfinding), UI (health, menus), save/load (serialize simple data, version the save format).

## Performance
1. Measure with the engine's profiler first.
2. Usual causes: too many draw calls, heavy scripts every frame, physics with too many colliders, garbage (allocations every frame), large textures.
3. Fixes: object pooling, batching or instancing, level of detail, cache references, run logic less often.
