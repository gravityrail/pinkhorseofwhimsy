# Paws vs. Pixels (Living Room LAN Party)

Four buddies glued to glowing screens. One very shaggy brown dog sprawled on the rug. Play as **Griff** in an arcade action game inspired by a holiday living room photograph!

- **Bark / Super Bork** (`Space` / Click): Disrupt focused friends, shake Christmas stockings for treats, reboot the Wi-Fi router, scare hallway eyes, and parry flying Slack/404 notifications right back at them.
- **Pounce / Dash** (`Shift` / `E` / Right-Click): Yank Alan's glowing RGB power cord, bat Marcus's loose couch mouse, tug Greg's plaid blanket, bounce Dave's tan pillow, or land a Snuggle Crit inside Golden Belly Rub rings.
- **Zoomies Overdrive** (`F` / `Q`): Fill the meter to 100% for 8 seconds of golden invincible turbo chaos!
- **5 Story Levels + Endless LAN Mode** with Web Audio synth-funk music, sound FX, star ratings, ranks, and persistent Top 10 high score leaderboards.

## Publish

Canonical source is here. Copy the runtime files and assets into `site/static/`:

```sh
mkdir -p site/static/paws-vs-pixels/src site/static/paws-vs-pixels/assets
cp games/paws-vs-pixels/{index.html,styles.css} site/static/paws-vs-pixels/
cp games/paws-vs-pixels/src/*.js site/static/paws-vs-pixels/src/
cp games/paws-vs-pixels/assets/{inspiration.jpg,screenshot.png} site/static/paws-vs-pixels/assets/
# The arcade cover comes from games/arcade-home/covers/masters (see tools/build-art.sh there)
```
