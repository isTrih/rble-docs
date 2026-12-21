# Server files and channel folders

On desktop, click the folder icon on the far left. On a phone, open the top-left menu of the chat list (your avatar on iPhone) and choose **服务器文件**. Here you can find maps, match recordings or configuration files. You can browse accessible folders before joining voice.

## Find the right folder

- Open **服务器文件** at server level for a list of accessible channels and file counts. Select a folder to open it.
- Select the chat title on desktop or Android, or the top-right More menu on iPhone. Choose **频道文件**. If you talk in A while reading B, this opens B’s folder.
- Use the back arrow for all channels. Private conversations use [message attachments](doc:im) and have no shared folder.

## Upload and download

Choose **上传文件** to select a regular file. Images and videos uploaded here retain their original bytes. Any format is allowed, from 1 byte to 256 MiB. Use the image or video button next to the composer for [inline media](doc:chat) that others can preview directly.

Choose the download button beside a file and follow the prompt to save it. The client verifies the content digest. Check the sender before opening programs, scripts or archives. A matching digest only verifies that you received the registered bytes.

## Transfer files during a call

Transfers continue during calls, voice channel changes and voice reconnections. You can cancel a transfer or sign out to stop it. Losing access to a folder after a move will stop the next download grant.

Clients impose no personal speed cap. A host sharing its uplink between voice and storage can temporarily reduce aggregate storage throughput when measured voice quality deteriorates. The first healthy sample lifts the limit. Independent S3 providers use their own network.

## Who can manage files

Anyone who can read the channel can download without an extra permission. Uploading requires [`FILES_UPLOAD`](doc:roles), separate from the media permission for images and videos. Uploaders who retain this permission can remove their own files. Media managers can remove files in channels they can access.

Check the folder and your permissions if a button is missing. Access changes may prevent the next part from loading. In voice-gated channels, leaving voice also removes admission. Ask the administrator to share files in a channel you can read independently.
