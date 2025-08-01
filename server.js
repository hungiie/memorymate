const express = require('express');
const bodyParser = require('body-parser');
const textToSpeech = require('@google-cloud/text-to-speech');
const fs = require('fs');
const path = require('path');

const app = express();
const client = new textToSpeech.TextToSpeechClient();

app.use(bodyParser.json());

app.post('/speak', async (req, res) => {
  const { text } = req.body;

  const request = {
    input: { text },
    voice: { languageCode: 'en-US', ssmlGender: 'NEUTRAL' },
    audioConfig: { audioEncoding: 'MP3' },
  };

  try {
    const [response] = await client.synthesizeSpeech(request);
    const audioFilePath = path.join(__dirname, 'output.mp3');
    fs.writeFileSync(audioFilePath, response.audioContent, 'binary');
    res.sendFile(audioFilePath);
  } catch (error) {
    console.error('ERROR:', error);
    res.status(500).send('Error generating speech');
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
