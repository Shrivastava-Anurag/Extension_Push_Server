"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner"
import { stat } from "fs";

export default function Home() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [quote, setQuote] = useState("");
  const [status, setStatus] = useState<"active" | "inactive" | "love">("active");

const isToggleDisabled = status === "love";

const updateStatus = async (nextStatus: any) => {
  setStatus(nextStatus);

  try {
    await fetch("/api/push", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        type: "SET_STATUS",
        status: nextStatus
      })
    });
  } catch (err) {
    console.error("Failed to push status", err);

    // Optional rollback
    // setStatus(status);
  }
};


const toggleStatus = () => {
  if (status === "love") return;

  updateStatus(status === "active" ? "inactive" : "active");
};

const toggleLove = () => {
  updateStatus(status === "love" ? "active" : "love");
};
  const push = async (payload: any) => {
    setSending(true);

    try {
      await fetch("/api/push", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      setMessage("");
      toast.success("Push sent successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to send push notification.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-black p-8">
      <div className="max-w-9xl mx-auto space-y-8">

      <div className="grid grid-cols-2 gap-10 pb-3">
                {/* WALLPAPER SECTION */}
        <Card className="border-2 border-stone-700  shadow-lg bg-stone-300 hover:shadow-xl transition-shadow p-0">
          <CardHeader className=" border-b-2 border-stone-200 rounded-t-md bg-stone-800 p-4">
            <CardTitle className="text-2xl text-stone-300 flex items-center gap-2">
              <span className="text-2xl">🎨</span>
              Set Wallpaper
            </CardTitle>
            <CardDescription className="text-stone-300/70">
              Choose from our collection of numbestone wallpapers
            </CardDescription>
          </CardHeader>

          <CardContent className="py-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((id) => (
                <button
                  key={id}
                  disabled={sending}
                  onClick={() =>
                    push({
                      type: "SET_WALLPAPER",
                      wallpaperId: id
                    })
                  }
                  className={`h-24 rounded-lg font-bold text-xl transition-all duration-200 flex items-center justify-center border-2 cursor-pointer ${
                    id % 2 === 0
                      ? "bg-stone-700 text-white border-stone-700 hover:bg-stone-700 hover:shadow-lg"
                      : "bg-stone-200 text-stone-900 border-stone-300 hover:bg-stone-200 hover:shadow-lg"
                  } disabled:opacity-50 disabled:cursor-not-allowed active:scale-95`}
                >
                  {id}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* EXTENSION STATUS SECTION */}
        <Card className="border-2 border-stone-700 shadow-lg bg-stone-300 hover:shadow-xl transition-shadow p-0">
          <CardHeader className="border-b-2 border-stone-200 rounded-t-md bg-stone-800 p-4">
            <CardTitle className="text-2xl text-stone-300 flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              Extension Status
            </CardTitle>
            <CardDescription className="text-stone-300/70">
              Manage your extension availability and state
            </CardDescription>
          </CardHeader>

          <CardContent className="py-6">
<div className="flex items-center justify-between p-6 bg-stone-50 rounded-lg border-2 border-stone-200">
  <div className="space-y-1">
    <h3 className="text-lg font-semibold text-stone-900">Status</h3>
    <p className="text-sm text-stone-600/70">
      Click the button to toggle extension state
    </p>
  </div>

  <div className="flex gap-4">
    
    {/* LOVE BUTTON */}
    <Button
      onClick={toggleLove}
      className={`font-bold px-6 py-6 rounded-lg transition-all duration-300 text-white text-base cursor-pointer ${
        status === "love"
          ? "bg-pink-600 hover:bg-pink-700 shadow-lg"
          : "bg-stone-400 hover:bg-stone-500"
      }`}
    >
      ❤️ LOVE
    </Button>

    {/* ACTIVE / INACTIVE TOGGLE */}
    <Button
      onClick={toggleStatus}
      disabled={isToggleDisabled}
      className={`font-bold px-8 py-6 rounded-lg transition-all duration-300 text-white text-base cursor-pointer ${
        isToggleDisabled
          ? "bg-gray-400 cursor-not-allowed"
          : status === "active"
          ? "bg-green-600 hover:bg-green-700 shadow-lg"
          : "bg-red-500 hover:bg-red-700 shadow-md"
      }`}
    >
      <span className="flex items-center gap-2">
        <span
          className={`w-3 h-3 rounded-full ${
            status === "active" ? "bg-white" : "bg-stone-100"
          } animate-pulse`}
        ></span>
        {status === "active" ? "ACTIVE" : "INACTIVE"}
      </span>
    </Button>
  </div>
</div>


            <div className="mt-4 flex justify-center">
                          <Badge
              className={`px-4 py-2 font-semibold text-base ${
                status === "active"
                  ? "bg-stone-100 text-stone-800"
                  : status === "inactive"
                  ? "bg-stone-200 text-stone-900"
                  : "bg-pink-100 text-pink-800"
              }`}
            >
              {status === "active"
                ? "✓ Back to Work"
                : status === "inactive"
                ? "✗ Away From Keyboard"
                : "❤️ Spreading Love"}
            </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-10">
         {/* Quote SECTION */}
        <Card className="border-none bg-stone-900 shadow-lg hover:shadow-xl transition-shadow py-2 h-[500px]">
          <CardHeader className="">
            <CardTitle className="text-2xl text-stone-200 flex items-center gap-2">
              Send Quote
            </CardTitle>
            <CardDescription className="text-stone-200/70">
              Create and send quotes to your extension
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6 space-y-4">
            {/* <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-900">Message Title</label>
              <Input
                placeholder="Enter notification title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-2 border-stone-200 focus:border-stone-500 text-stone-950 placeholder:text-stone-300/50"
              />
            </div> */}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-900">Quote Content</label>
              <Textarea
                placeholder="Enter quote message"
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="border-2 border-stone-200 focus:border-stone-500 text-stone-50 font-bold placeholder:text-stone-300/50 h-60"
              />
            </div>

            <div className="pt-4">
              <Button
                disabled={sending || !quote}
                onClick={() =>
                  push({
                    type: "QUOTE",
                    quote
                  })
                }
                className="w-full bg-stone-500 hover:bg-stone-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? "Sending..." : "Send Quote"}
              </Button>
            </div>
          </CardContent>
        </Card>


         {/* MESSAGE SECTION */}
        <Card className="border-none bg-stone-900 shadow-lg hover:shadow-xl transition-shadow py-2 h-[500px]">
          <CardHeader className="">
            <CardTitle className="text-2xl text-stone-200 flex items-center gap-2">
              Send Message
            </CardTitle>
            <CardDescription className="text-stone-200/70">
              Create and send notifications to your extension
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6 space-y-4">
            {/* <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-900">Message Title</label>
              <Input
                placeholder="Enter notification title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-2 border-stone-200 focus:border-stone-500 text-stone-950 placeholder:text-stone-300/50"
              />
            </div> */}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-900">Message Content</label>
              <Textarea
                placeholder="Enter notification message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border-2 border-stone-200 focus:border-stone-500 text-stone-50 font-bold placeholder:text-stone-300/50 h-60"
              />
            </div>

            <div className="pt-4">
              <Button
                disabled={sending || !message}
                onClick={() =>
                  push({
                    type: "SEND_MESSAGE",
                    message
                  })
                }
                className="w-full bg-stone-500 hover:bg-stone-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? "Sending..." : "Send Notification"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      </div>
    </main>
  );
}
