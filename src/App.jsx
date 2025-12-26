import { useRef, useState } from "react";

function App() {
  const [recording, setRecording] = useState(false);
  const [text, setText] = useState("");
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    setRecording(true);
    setText("Listening...");

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
    });

    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (e) => {
      audioChunksRef.current.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunksRef.current, {
        type: "audio/webm",
      });

      const response = await fetch(
        "https://api.deepgram.com/v1/listen?model=nova-2",
        {
          method: "POST",
          headers: {
            Authorization: `Token ${import.meta.env.VITE_DEEPGRAM_KEY}`,
            "Content-Type": "audio/webm",
          },
          body: audioBlob,
        }
      );

      const result = await response.json();
      const transcript =
        result.results?.channels?.[0]?.alternatives?.[0]?.transcript;

      setText(transcript || "No speech detected");
    };

    mediaRecorder.start();
    mediaRecorderRef.current = mediaRecorder;
  };

  const stopRecording = () => {
    setRecording(false);
    mediaRecorderRef.current?.stop();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Wispr Clone</h2>

      <button onClick={recording ? stopRecording : startRecording}>
        {recording ? "Stop Recording" : "Start Recording"}
      </button>

      <br /><br />

      <textarea rows={10} cols={50} value={text} readOnly />
    </div>
  );
}

export default App;
