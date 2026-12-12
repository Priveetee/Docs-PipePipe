# Play on your TV or another device

PipePipe can send a video from your phone to another device that also runs
PipePipe, for example a TV. Your phone then becomes the remote control.

This only works from PipePipe to PipePipe. Chromecast, DLNA and Kodi are not
supported.

## What you need

- PipePipe installed on both devices, and open on the one that receives.
- Both devices on the same home network. A guest Wi-Fi or a VPN often prevents
  them from seeing each other.
- For a video from a plugin service, such as PeerTube, the same plugin on the
  receiving device.

On a TV, receiving is already allowed. On a phone or a tablet, turn it on first:
**Settings > Advanced > Receive casts from other PipePipe devices**.

## Send a video

1. On your phone, open the video.
2. Tap the small arrow next to the title to show all the buttons.
3. Tap **Cast to PipePipe**.

<div class="screenshot-callout" role="img" aria-label="Video page with the arrow next to the title and the Cast to PipePipe button highlighted">
  <img src="/screenshots/pipepipe-video-actions-5.6.2-api36.png" alt="Buttons under the title of a video">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="960" y="742" width="110" height="118" rx="28" />
    <circle class="callout-number" cx="1015" cy="742" r="42" /><text x="1015" y="742">1</text>
    <rect class="callout-box" x="800" y="1210" width="268" height="145" rx="28" />
    <circle class="callout-number" cx="934" cy="1210" r="42" /><text x="934" y="1210">2</text>
  </svg>
</div>

***1** shows or hides the buttons. **2** looks for the other devices.*

4. Choose the device in the list.
5. The first time, the receiving device shows a four-digit code for a few
   seconds. Type it on your phone. It is not asked again later.

In fullscreen, the same button is in the menu that opens with the arrow at the
top right of the player.

## Control the playback

![Remote control shown on the phone while another device plays the video](/screenshots/pipepipe-cast-remote-5.6.2-api36.png)

From your phone you can pause, move in the video, go to the previous or next one,
change the speed and repeat. To change the volume, use the remote of the TV or
the buttons of the receiving device.

- **Close** hides the remote control; the video goes on. To open it again, open
  the play queue and choose **PipePipe remote control** in its menu.
- **Disconnect** stops controlling the device.

## It does not work

| What you see | What to do |
| --- | --- |
| The device is not in the list | Open PipePipe on it. Check that both are on the same Wi-Fi, turn off the VPN, and on a phone or tablet check **Receive casts from other PipePipe devices**. |
| **Wrong code** | Ask again, and read the new code on the receiving device. |
| **Too many wrong codes** | Close PipePipe completely on the receiving device, open it again, then retry. |
| The device "does not have the plugin installed" | Install the [plugin](./plugins) on the receiving device too. |
| The device "could not load this video" | Try to open the video directly on that device. If it fails there too, the problem is the [playback](/issues/youtube-playback), not the casting. |
| The connection was lost | Tap **Reconnect**. |

Receiving keeps a small listener running while PipePipe is open, which uses some
battery. Turn the setting off on the devices that never receive anything.
