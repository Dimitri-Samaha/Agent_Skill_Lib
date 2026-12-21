## Templates
### One-page GDD
Title · pitch · genre/platform · core loop · 3 mechanics · controls · progression · art/sound direction · scope · out of scope.

### Balance table
Item | cost | damage/effect | rate | DPS or value per cost | role | notes.

### Milestones
Prototype (core loop fun?) → vertical slice → content → polish → release; each with done criteria.

## Worked example
Request: "Script: jump with coyote time, Unity 2D."
```csharp
public class PlayerJump : MonoBehaviour {
    [SerializeField] float jumpForce = 12f, coyoteTime = 0.12f, bufferTime = 0.12f;
    Rigidbody2D rb; float coyote, buffer; bool grounded;
    void Awake() => rb = GetComponent<Rigidbody2D>();
    void Update() {
        coyote = grounded ? coyoteTime : coyote - Time.deltaTime;
        buffer = Input.GetButtonDown("Jump") ? bufferTime : buffer - Time.deltaTime;
        if (buffer > 0 && coyote > 0) { rb.velocity = new Vector2(rb.velocity.x, jumpForce); buffer = coyote = 0; }
    }
    void OnCollisionStay2D(Collision2D c) => grounded = true;
    void OnCollisionExit2D(Collision2D c) => grounded = false;
}
```
Attach to the player with a Rigidbody2D; for real ground checks use a small overlap box at the feet.

## Expert checklist
- Engine and version stated; code compiles.
- Tuning values exposed to the editor.
- Performance measured with the profiler.
- Original assets and ideas only.

## Common mistakes
- Physics in Update instead of FixedUpdate.
- Too many features before the core loop is fun.
- Optimizing without profiling.
