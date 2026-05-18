const ImageKit= require('@imagekit/nodejs')

const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE,
})

async function uploadFile(file){
    const result = await ImageKitClient.files.upload({
        file,
        fileName: `music-${Date.now()}`,
        folder: 'spotify-music',

    })
    return result;

}

module.exports = { uploadFile }