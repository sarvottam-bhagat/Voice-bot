import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function VoiceBot() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript;
        console.log("Heard:", transcript);
        
        setMessages(prev => [...prev, { role: "user", content: transcript }]);
        setIsListening(false);
        setIsProcessing(true);

        try {
          const { data, error } = await supabase.functions.invoke("voice-chat", {
            body: { message: transcript },
          });

          if (error) throw error;

          const aiResponse = data.message;
          setMessages(prev => [...prev, { role: "assistant", content: aiResponse }]);

          // Play OpenAI TTS audio if available, fallback to browser TTS
          if (data.audioBase64) {
            playAudioFromBase64(data.audioBase64);
          } else {
            speakText(aiResponse);
          }
        } catch (error) {
          console.error("Error:", error);
          toast.error("Failed to get response. Please try again.");
        } finally {
          setIsProcessing(false);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
        toast.error("Speech recognition error. Please try again.");
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    synthRef.current = window.speechSynthesis;

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
      toast.success("Listening... Speak now!");
    } else {
      toast.error("Speech recognition not supported in this browser.");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const playAudioFromBase64 = (audioBase64: string) => {
    try {
      // Convert base64 to blob
      const byteCharacters = atob(audioBase64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'audio/mpeg' });

      // Create audio URL and play
      const audioUrl = URL.createObjectURL(blob);
      const audio = new Audio(audioUrl);

      audio.onloadstart = () => setIsSpeaking(true);
      audio.onended = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl); // Clean up
      };
      audio.onerror = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
        toast.error("Failed to play audio. Using fallback voice.");
      };

      audio.play().catch((error) => {
        console.error("Audio play failed:", error);
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
        toast.error("Audio playback failed. Check browser permissions.");
      });
    } catch (error) {
      console.error("Error playing audio:", error);
      toast.error("Failed to process audio response.");
    }
  };

  const speakText = (text: string) => {
    if (synthRef.current) {
      synthRef.current.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);

      synthRef.current.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Voice Bot
          </h1>
          <p className="text-muted-foreground text-lg">
            Ask me about my life, skills, or goals
          </p>
        </div>

        {/* Microphone Button */}
        <div className="flex justify-center">
          <div className="relative">
            {isListening && (
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            )}
            <Button
              size="lg"
              onClick={isListening ? stopListening : startListening}
              disabled={isSpeaking || isProcessing}
              className={`
                relative w-32 h-32 rounded-full transition-all duration-300
                ${isListening ? 'bg-accent hover:bg-accent/90' : 'bg-primary hover:bg-primary/90'}
                ${isSpeaking || isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {isListening ? (
                <MicOff className="w-12 h-12" />
              ) : (
                <Mic className="w-12 h-12" />
              )}
            </Button>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="text-center">
          {isListening && (
            <p className="text-accent text-lg animate-pulse">Listening...</p>
          )}
          {isProcessing && (
            <p className="text-primary text-lg animate-pulse">Thinking...</p>
          )}
          {isSpeaking && (
            <div className="flex items-center justify-center gap-2 text-accent">
              <Volume2 className="w-5 h-5 animate-pulse" />
              <p className="text-lg">Speaking...</p>
            </div>
          )}
        </div>

        {/* Conversation History */}
        {messages.length > 0 && (
          <Card className="p-6 space-y-4 max-h-[400px] overflow-y-auto bg-card/50 backdrop-blur border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Conversation</h2>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg ${
                  msg.role === "user"
                    ? "bg-secondary ml-8"
                    : "bg-primary/10 mr-8"
                }`}
              >
                <p className="text-sm font-semibold mb-1 text-muted-foreground">
                  {msg.role === "user" ? "You" : "AI"}
                </p>
                <p className="text-foreground">{msg.content}</p>
              </div>
            ))}
          </Card>
        )}

        {/* Example Questions */}
        {messages.length === 0 && (
          <Card className="p-6 bg-card/50 backdrop-blur border-border">
            <h3 className="text-lg font-semibold mb-3 text-foreground">Try asking:</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• "What should I know about your life story?"</li>
              <li>• "What's your number one superpower?"</li>
              <li>• "What areas do you want to grow in?"</li>
              <li>• "What misconceptions do people have about you?"</li>
              <li>• "How do you push your boundaries?"</li>
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
}
