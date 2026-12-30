# Taraaz · Development timeline

[Open Taraaz](https://taraaz-daily.github.io/) · [Android release](https://github.com/taraaz-daily/taraaz-daily.github.io/releases/tag/v1.1.0)

**Sadra Derhami** · Product Designer & Developer · Built with Codex

<img align="right" width="190" src="docs/daily-example.png" alt="Daily inventory with sample scores">

1. **Brief** — A group commissioned a daily Step 10 inventory.
2. **Requirements** — Support offline use, private notes and selective sharing.
3. **Stack** — Share React Native and Expo code across Android and web.
4. **Design** — Support Persian RTL, English LTR and two calendars.
5. **Core** — Save scores locally and summarize each week.
6. **Launch** — Some users in Iran could not reach the Expo site.
7. **Optimization** — ARM64 targeting and compression cut APK size by 82%.
8. **Hosting** — [Added GitHub Pages](https://github.com/taraaz-daily/taraaz-daily.github.io/commit/e35e4b052db684b2aca68fd7eeb4abe5b7956aff) and verified access on the affected connection.
9. **Migration** — [Expanded 24 questions to 25](https://github.com/taraaz-daily/taraaz-daily.github.io/commit/a85b4db8627e2e5a66a4a7428a7ca712b4d500a0). Android retained prior entries.
10. **Release** — Shipped [personalized reports](https://github.com/taraaz-daily/taraaz-daily.github.io/commit/28e8601f7f36b5cdf6d99ed7261e202bc1cd13a1) on web and Android 1.1.0.
11. **Validation** — 15 automated tests passed. Manual checks passed on Android (including an upgrade) and in the iPhone browser.

<br clear="right">

```mermaid
flowchart LR
    A[Daily answers] --> B[On-device storage]
    B --> C[Weekly insights]
    B --> D[Private JSON backup]
    B --> E[Share preview] --> F[Text or image]
```
