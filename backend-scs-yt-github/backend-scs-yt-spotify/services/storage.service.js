import ImageKit from "@imagekit/nodejs";

const imageKit = new ImageKit({
  privateKey: process.env.IMAGE_KIT_PRIVATE_KEY,
});

async function uploadFile(buffer) {
  const base64File = buffer.toString("base64");

  const result = await imageKit.files.upload({
    file: base64File,
    fileName: "music_" + Date.now(),
    folder: "spotify/music",
  });

  return result;
}

export default uploadFile;
