# Nivara OS — Debian 13 puro con Niri y Aurora Shell

> Un escritorio Wayland ligero. Sin ruido.

![Debian 13 Trixie](https://img.shields.io/badge/Debian-13_%22Trixie%22-A81D33?logo=debian&logoColor=white)
![amd64](https://img.shields.io/badge/arch-amd64-2F6FEB)
![Niri](https://img.shields.io/badge/Niri-26.04-7C6AE6)
![Aurora Shell](https://img.shields.io/badge/Aurora_Shell-1.0.1-A8F04A?labelColor=1a1f16)
![Wayland](https://img.shields.io/badge/Wayland-session-4EA1FF)
![Sin telemetría](https://img.shields.io/badge/telemetría-desactivada-2ea043)

**[Descargar ISO (v1.0)](https://github.com/agrdev85/nivara-web/releases/latest)** · **[Landing](https://agrdev85.github.io/nivara-web/)** · **[Issues](https://github.com/agrdev85/NivaraOS/issues)**

---

## Descargar

- Página de releases (ISO): **https://github.com/agrdev85/nivara-web/releases/latest** (release v1.0)
- Descarga directa (v1.0): https://huggingface.co/agrdev85/nivara-os-iso/resolve/main/NivaraOS-1.0-amd64-amd64.hybrid.iso
- SHA-256: https://github.com/agrdev85/nivara-web/releases/download/v1.0/NivaraOS-1.0-amd64-amd64.hybrid.iso.sha256

**Verificar integridad (SHA-256):**

```bash
sha256sum -c NivaraOS-1.0-amd64-amd64.hybrid.iso.sha256
```

Descarga el archivo `.sha256`, colócalo junto a la ISO y ejecuta el comando para verificar la integridad.

## Qué es Nivara OS

Nivara OS es una distribución ligera basada en **Debian 13 «Trixie»** puro (amd64), con **Niri 26.04** como compositor Wayland y **Aurora Shell 1.0.1** como escritorio. Arranca en BIOS y UEFI, se instala con **Calamares**, funciona en **modo offline** y no incluye **telemetría**.

**Apps incluidas:** Firefox ESR, Thunar, Loupe, Synaptic, Alacritty, Foot, Starship, Celluloid, MPV, GParted, Discos, Fuzzel, btop, htop, fastfetch, grim, slurp, Swappy, Mousepad, File Roller, tmux.

## Historia del nombre Nivara

> Nivara nace de una idea simple: un escritorio no debería estorbar. Como la aurora que ilumina sin ruido, Nivara aparece cuando el sistema despierta: ordena las ventanas, limpia la barra y deja que lo importante —tu trabajo— tenga todo el espacio. El nombre une Niri (el compositor Wayland que hace fluir las ventanas como un río) y Aurora (el shell que las viste). Nivara no es la suma de dos piezas: es el espacio entre ellas, el aura que hace que Niri y Aurora se entiendan. En sánscrito, *nivāra* nombra un grano silvestre que crece sin pedir permiso; en Nivara OS, ese grano es la base Debian: discreta, libre y suficiente. Nivara OS no quiere ser la distro más grande, sino la que abres y no tienes que pelear con ella.

**EN**

> Nivara starts from a simple idea: a desktop shouldn't get in the way. Like an aurora that lights up without noise, Nivara appears when the system wakes: it tidies windows, clears the bar, and gives what matters —your work— all the room. The name brings together Niri (the Wayland compositor that lets windows flow like a river) and Aurora (the shell that dresses them). Nivara isn't the sum of two pieces: it's the space between them, the aura that makes Niri and Aurora understand each other. In Sanskrit, *nivāra* names a wild grain that grows without asking permission; in Nivara OS, that grain is the Debian base: quiet, free, and enough. Nivara OS doesn't aim to be the biggest distro, but the one you open and don't have to fight.

## Instalación en 3 pasos

1. **Descarga la ISO** — imagen `amd64` desde el [release oficial](https://github.com/agrdev85/nivara-web/releases/latest).
2. **Arranca y elige Niri** — graba el USB, arranca en BIOS o UEFI. La sesión live abre Niri + Aurora Shell. **Acceso live:** usuario `live` · contraseña `live`.
3. **Instala a tu manera** — Calamares: particionado, usuario y ajustes. Aurora se configura en segundo plano; para el asistente, activa «Configuración avanzada de Aurora (abrir asistente)».

## Escritorios opcionales

- **Por defecto (incluido, offline):** Niri + Aurora Shell.
- **Opcionales (requieren conexión, desde repos Debian):** GNOME, KDE Plasma, Xfce, LXQt, Cinnamon, MATE, LXDE, Sway, Wayfire.
- **No disponibles en Debian 13 para esta imagen:** COSMIC y Budgie.

## Enlaces

- Landing: https://agrdev85.github.io/nivara-web/
- Releases: https://github.com/agrdev85/nivara-web/releases/latest
- Issues: https://github.com/agrdev85/NivaraOS/issues
- Donaciones: https://agrdev85.github.io/-aurora-web/#donar

---
*Nivara OS — Debian 13 puro, Niri + Aurora Shell. Sin ruido.*
