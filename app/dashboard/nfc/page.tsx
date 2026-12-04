"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  Smartphone,
  Monitor,
  Nfc,
  RefreshCw,
  CreditCard,
  Copy,
  Info,
  Radio,
  CheckCircle,
  CircleAlert
} from "lucide-react";

type AgentStatus = {
  success: boolean;
  version?: string;
  status?: string;
  reader_connected?: boolean;
  reader?: string | null;
};

type NfcReadResult = {
  success: boolean;
  reader_connected?: boolean;
  reader?: string | null;
  card_present?: boolean;
  uid?: string | null;
  message?: string;
};

type NfcReadUrlResult = {
  success: boolean;
  card_present?: boolean;
  uid?: string | null;
  url?: string | null;
  message?: string;
};

type NfcWriteResult = {
  success: boolean;
  card_present?: boolean;
  uid?: string | null;
  url?: string;
  written_pages?: number[];
  message?: string;
};

export default function NFCPage() {
  const { data: session } = useSession();

  const [webNfcSupported, setWebNfcSupported] =
    useState(false);

  const [agentStatus, setAgentStatus] =
    useState<AgentStatus | null>(null);

  const [checkingAgent, setCheckingAgent] =
    useState(false);

  const [profileUrl, setProfileUrl] =
    useState("");

  const [writing, setWriting] =
    useState(false);

  const [readingCard, setReadingCard] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [cardUid, setCardUid] =
    useState<string | null>(null);

  const [storedUrl, setStoredUrl] =
    useState<string | null>(null);

  // =========================================================
  // WEB NFC DETECTION
  // =========================================================

  useEffect(() => {
    if ("NDEFReader" in window) {
      setWebNfcSupported(true);
    }
  }, []);

  // =========================================================
  // GET / CREATE NFC CARD
  // =========================================================

  useEffect(() => {
    const setupNfcCard = async () => {
      if (!session?.user?.email) {
        return;
      }

      try {
        const response = await fetch(
          "/api/test-nfc",
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (
          response.ok &&
          data?.success &&
          data?.card?.token
        ) {
          setProfileUrl(
            `https://ilinq.team/card/${data.card.token}`
          );
        }
      } catch (error) {
        console.error(
          "NFC card setup error:",
          error
        );

        setMessage(
          "❌ Unable to load NFC card information."
        );
      }
    };

    setupNfcCard();
  }, [session]);

  // =========================================================
  // CHECK LOCAL AGENT
  // =========================================================

  const checkLocalAgent = async () => {
    setCheckingAgent(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8765/status",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(
          "NFC Local Agent is not responding."
        );
      }

      const data: AgentStatus =
        await response.json();

      setAgentStatus(data);

    } catch (error) {
      console.info("NFC Local Agent is currently unavailable.");

      setAgentStatus({
        success: false,
        status: "offline",
        reader_connected: false,
        reader: null,
      });

    } finally {
      setCheckingAgent(false);
    }
  };

  // =========================================================
  // INITIAL LOCAL AGENT CHECK
  // =========================================================

  useEffect(() => {
    checkLocalAgent();
  }, []);

  // =========================================================
  // READ CURRENT NFC CARD URL
  // =========================================================

  const readNfcCard = async () => {
    setReadingCard(true);
    setMessage("");
    setCardUid(null);
    setStoredUrl(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8765/nfc/read-url",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Unable to communicate with the NFC Local Agent."
        );
      }

      const data: NfcReadUrlResult =
        await response.json();

      if (!data.success) {
        if (
          data.message
            ?.toLowerCase()
            .includes("removed")
        ) {
          setMessage(
            "⚠️ Please place an NFC card on the ACR122U reader."
          );
        } else {
          setMessage(
            `❌ ${
              data.message ||
              "Unable to read the NFC card."
            }`
          );
        }

        return;
      }

      if (!data.card_present) {
        setMessage(
          "⚠️ Please place an NFC card on the ACR122U reader."
        );

        return;
      }

      setCardUid(
        data.uid || null
      );

      setStoredUrl(
        data.url || null
      );

      if (data.url) {
        setMessage(
          "✅ NFC card read successfully."
        );
      } else {
        setMessage(
          "⚠️ Card detected, but no readable URL was found."
        );
      }

    } catch (error) {
      console.error(
        "NFC card read error:",
        error
      );

      setMessage(
        `❌ ${
          error instanceof Error
            ? error.message
            : "Failed to read NFC card."
        }`
      );

    } finally {
      setReadingCard(false);
    }
  };

  // =========================================================
  // WINDOWS / ACR122U WRITER
  // =========================================================

  const writeWithLocalAgent = async () => {
    if (!profileUrl) {
      setMessage(
        "❌ NFC URL is not ready yet."
      );
      return;
    }

    setWriting(true);
    setMessage("");

    try {
      const statusResponse = await fetch(
        "http://127.0.0.1:8765/status",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!statusResponse.ok) {
        throw new Error(
          "NFC Local Agent is not available."
        );
      }

      const status: AgentStatus =
        await statusResponse.json();

      if (!status.reader_connected) {
        setMessage(
          "⚠️ ACR122U reader is not connected."
        );
        return;
      }

      const readResponse = await fetch(
        "http://127.0.0.1:8765/nfc/read",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!readResponse.ok) {
        throw new Error(
          "Unable to check the NFC card."
        );
      }

      const card: NfcReadResult =
        await readResponse.json();

      if (
        !card.card_present ||
        !card.uid
      ) {
        setMessage(
          "⚠️ Please place an NFC card on the ACR122U reader and try again."
        );

        return;
      }

      setMessage(
        `🔄 Card detected (${card.uid}). Writing NFC card...`
      );

      const response = await fetch(
        "http://127.0.0.1:8765/nfc/write",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            url: profileUrl,
          }),
        }
      );

      const data: NfcWriteResult =
        await response.json();

      if (!data.success) {
        const errorMessage =
          data.message ||
          "NFC card write failed.";

        if (
          errorMessage
            .toLowerCase()
            .includes("card") &&
          errorMessage
            .toLowerCase()
            .includes("removed")
        ) {
          setMessage(
            "⚠️ The NFC card was removed. Please place it back on the reader and try again."
          );

          return;
        }

        setMessage(
          `❌ ${errorMessage}`
        );

        return;
      }

      setMessage(
        `✅ NFC card written successfully. UID: ${
          data.uid || card.uid
        }`
      );

      setCardUid(
        data.uid || card.uid
      );

      setStoredUrl(
        data.url || profileUrl
      );

      await checkLocalAgent();

    } catch (error) {
      console.error(
        "Local NFC write error:",
        error
      );

      setMessage(
        `❌ ${
          error instanceof Error
            ? error.message
            : "Failed to communicate with the NFC reader."
        }`
      );

    } finally {
      setWriting(false);
    }
  };

  // =========================================================
  // MOBILE WEB NFC WRITER
  // =========================================================

  const writeWithWebNfc = async () => {
    if (!profileUrl) {
      setMessage(
        "❌ NFC URL is not ready yet."
      );
      return;
    }

    setWriting(true);
    setMessage("");

    try {
      // @ts-ignore
      const ndef = new NDEFReader();

      await ndef.write({
        records: [
          {
            recordType: "url",
            data: profileUrl,
          },
        ],
      });

      setMessage(
        "✅ NFC card written successfully!"
      );

    } catch (error) {
      console.error(
        "Web NFC write error:",
        error
      );

      setMessage(
        "❌ Failed to write NFC card."
      );

    } finally {
      setWriting(false);
    }
  };

  // =========================================================
  // MAIN WRITE
  // =========================================================

  const writeNFC = async () => {
    if (webNfcSupported) {
      await writeWithWebNfc();
      return;
    }

    await writeWithLocalAgent();
  };

  // =========================================================
  // COPY URL
  // =========================================================

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(
        profileUrl
      );

      setMessage(
        "✅ NFC URL copied!"
      );

    } catch {
      setMessage(
        "❌ Failed to copy URL."
      );
    }
  };

  // =========================================================
  // LOCAL READER STATUS
  // =========================================================

  const localReaderAvailable =
    Boolean(
      agentStatus?.success &&
      agentStatus?.reader_connected
    );

  // =========================================================
  // UI
  // =========================================================

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-5 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            NFC Tools
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Read, write and manage your NFC business cards.
          </p>
        </div>

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-blue-500 text-white p-7 mb-6">
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white/15 p-4">
              <Nfc size={34} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">
                Connect with a single tap
              </h2>
              <p className="text-sm text-blue-100 mt-2">
                Turn your NFC card into a powerful digital networking tool.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-6">

          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold">
                NFC Compatibility
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Check your device and reader availability.
              </p>
            </div>

            <button
              onClick={checkLocalAgent}
              disabled={checkingAgent}
              className="inline-flex items-center gap-2 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold hover:bg-blue-50 disabled:opacity-50"
            >
              <RefreshCw size={17} className={checkingAgent ? "animate-spin" : "text-blue-600"} />
              {checkingAgent ? "Checking..." : "Check NFC Reader"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 text-blue-600 rounded-xl p-3">
                  <Smartphone size={23} />
                </div>
                <h3 className="font-semibold">Mobile NFC</h3>
              </div>

              <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                webNfcSupported
                  ? "bg-green-100 text-green-700"
                  : "bg-slate-200 text-slate-600"
              }`}>
                {webNfcSupported ? "Available" : "Not supported"}
              </span>

              <p className="text-sm text-slate-500 mt-3">
                {webNfcSupported
                  ? "Your browser supports Web NFC."
                  : "Web NFC is not available in this browser."}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 text-blue-600 rounded-xl p-3">
                  <Monitor size={23} />
                </div>
                <h3 className="font-semibold">ACR122U NFC Reader</h3>
              </div>

              <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                localReaderAvailable
                  ? "bg-green-100 text-green-700"
                  : "bg-amber-100 text-amber-700"
              }`}>
                {checkingAgent
                  ? "Checking..."
                  : localReaderAvailable
                  ? "Connected"
                  : agentStatus?.success
                  ? "Reader disconnected"
                  : "Agent unavailable"}
              </span>

              <p className="text-sm text-slate-500 mt-3">
                {localReaderAvailable
                  ? agentStatus?.reader || "NFC reader connected."
                  : "Connect your reader and start the Windows NFC Local Agent."}
              </p>

              {agentStatus?.success && agentStatus.version && (
                <p className="text-xs text-slate-500 mt-2">
                  Agent version: {agentStatus.version}
                </p>
              )}
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-blue-50 text-blue-600 rounded-xl p-3">
                <Radio size={23} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Read NFC Card</h2>
                <p className="text-sm text-slate-500">
                  Discover information stored on your card.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 py-10 text-center mb-5">
              <CreditCard size={58} className="mx-auto text-blue-400 mb-4" />
              <p className="font-semibold text-sm">
                Place your NFC card on the reader
              </p>
              <p className="text-xs text-slate-500 mt-2">
                ACR122U reader connection required
              </p>
            </div>

            <button
              onClick={readNfcCard}
              disabled={readingCard || !localReaderAvailable}
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3.5 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition"
            >
              {readingCard ? "Reading NFC Card..." : "Read NFC Card"}
            </button>

            {(cardUid || storedUrl) && (
              <div className="mt-5 space-y-4">
                {cardUid && (
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      Card UID
                    </p>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono text-sm break-all">
                      {cardUid}
                    </div>
                  </div>
                )}
                {storedUrl && (
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      Stored URL
                    </p>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-blue-600 break-all">
                      {storedUrl}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-blue-50 text-blue-600 rounded-xl p-3">
                <Nfc size={23} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Write NFC Card</h2>
                <p className="text-sm text-slate-500">
                  Program your digital card onto an NFC tag.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 py-10 text-center mb-5">
              <Nfc size={58} className="mx-auto text-blue-400 mb-4" />
              <p className="font-semibold text-sm">
                Ready to program your digital identity
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Use mobile NFC or your connected reader
              </p>
            </div>

            <p className="text-xs font-semibold text-slate-600 mb-2">
              Your NFC Card URL
            </p>

            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 mb-4">
              <p className="flex-1 min-w-0 break-all text-xs text-slate-600">
                {profileUrl || "Generating NFC token..."}
              </p>
              <button
                onClick={copyUrl}
                disabled={!profileUrl}
                title="Copy NFC URL"
                aria-label="Copy NFC URL"
                className="shrink-0 rounded-lg bg-white border border-slate-200 p-2 text-blue-600 hover:bg-blue-50 disabled:opacity-50"
              >
                <Copy size={17} />
              </button>
            </div>

            <button
              onClick={writeNFC}
              disabled={
                writing ||
                !profileUrl ||
                (!webNfcSupported && !localReaderAvailable)
              }
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3.5 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition"
            >
              {writing
                ? "Writing NFC..."
                : webNfcSupported
                ? "Write NFC Card"
                : "Write NFC Card with ACR122U"}
            </button>

            <p className="text-xs text-slate-500 mt-4">
              {webNfcSupported
                ? "Writing method: Mobile Web NFC"
                : localReaderAvailable
                ? "Writing method: ACR122U Local Agent"
                : "Connect a supported NFC reader to enable writing."}
            </p>
          </section>
        </div>

        {message && (
          <div
            role="status"
            className={`mt-6 flex items-center gap-3 rounded-2xl border p-5 text-sm ${
              message.startsWith("❌")
                ? "bg-red-50 border-red-200 text-red-700"
                : message.startsWith("⚠")
                ? "bg-amber-50 border-amber-200 text-amber-700"
                : message.startsWith("✅")
                ? "bg-green-50 border-green-200 text-green-700"
                : "bg-blue-50 border-blue-200 text-blue-700"
            }`}
          >
            {message.startsWith("✅")
              ? <CheckCircle size={20} className="shrink-0" />
              : <CircleAlert size={20} className="shrink-0" />}
            {message}
          </div>
        )}

        <section className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <Info size={21} className="text-blue-600 shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900">
                Getting started with NFC
              </h3>
              <p className="text-sm text-blue-700 mt-2 leading-relaxed">
                For desktop NFC programming, connect your ACR122U reader
                to a Windows computer and start the NFC Local Agent.
                For mobile programming, use a compatible device and
                browser with Web NFC support.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
