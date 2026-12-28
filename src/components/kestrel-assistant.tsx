import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "./ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "./ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "./ai-elements/prompt-input";
import { Shimmer } from "./ai-elements/shimmer";

type ChatMessage = { role: "user" | "assistant"; parts: { type: "text"; text: string }[] };

export function KestrelAssistant({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  async function send(text: string) {
    if (busy || !text.trim()) return;
    const next: ChatMessage[] = [
      ...messages,
      { role: "user", parts: [{ type: "text", text: text.trim() }] },
    ];
    setMessages(next);
    setInput("");
    setBusy(true);
    setError("");
    let answer = "";
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((message) => ({
            role: message.role,
            content: message.parts.map((part) => part.text).join(""),
          })),
        }),
      });
      if (!response.ok || !response.body)
        throw new Error("The assistant is unavailable right now. Please try again later.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let completed = false;
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buffer += decoder.decode(chunk.value, { stream: true });
        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = frames.pop() ?? "";
        for (const frame of frames) {
          const data = frame
            .split(/\r?\n/)
            .filter((line) => line.startsWith("data:"))
            .map((line) => line.slice(5).trim())
            .join("\n");
          if (!data || data === "[DONE]") continue;
          const event = JSON.parse(data);
          if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
            answer += event.delta;
            setMessages([...next, { role: "assistant", parts: [{ type: "text", text: answer }] }]);
          }
          if (event.type === "response.completed") completed = true;
          if (["error", "response.failed", "response.incomplete"].includes(event.type))
            throw new Error(
              "The assistant could not complete that answer. Please try again later.",
            );
        }
      }
      if (!completed || !answer)
        throw new Error("The assistant could not complete that answer. Please try again later.");
    } catch (failure) {
      setMessages(next);
      setError(failure instanceof Error ? failure.message : "The assistant is unavailable.");
    } finally {
      setBusy(false);
      textarea.current?.focus();
    }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[min(720px,90dvh)] max-w-xl flex-col gap-4 bg-background text-foreground">
        <div className="flex items-center gap-3">
          <img src="/favicon.png" width="40" height="40" alt="" className="rounded-xl" />
          <div>
            <DialogTitle>Kestrel AI assistant</DialogTitle>
            <DialogDescription>Your guide to the Kestrel Vault design concept.</DialogDescription>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Not a real bank. Never share account details or passwords. Chat clears when you refresh.
        </p>
        <Conversation className="min-h-0 flex-1">
          <ConversationContent>
            {messages.length === 0 ? (
              <div className="py-8">
                <h3 className="text-xl font-bold">Explore Kestrel Vault</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Ask about the five card designs, the building concept, or how to use the homepage.
                </p>
              </div>
            ) : null}
            {messages.map((message, index) => (
              <Message key={index} from={message.role}>
                <MessageContent
                  className={
                    message.role === "user"
                      ? "rounded-2xl bg-primary px-4 py-3 text-primary-foreground"
                      : "text-foreground"
                  }
                >
                  {message.parts.map((part, partIndex) => (
                    <MessageResponse key={partIndex}>{part.text}</MessageResponse>
                  ))}
                </MessageContent>
              </Message>
            ))}
            {busy && messages.at(-1)?.role !== "assistant" ? <Shimmer>Thinking...</Shimmer> : null}
            {error ? (
              <p role="alert" className="text-sm text-foreground">
                {error}
              </p>
            ) : null}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
        <PromptInput onSubmit={({ text }) => send(text)}>
          <PromptInputTextarea
            ref={textarea}
            autoFocus
            aria-label="Message Kestrel assistant"
            placeholder="Ask about Kestrel Vault..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            disabled={busy}
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit
              aria-label="Send message"
              status={busy ? "submitted" : "ready"}
              disabled={busy || !input.trim()}
            />
          </PromptInputFooter>
        </PromptInput>
      </DialogContent>
    </Dialog>
  );
}
