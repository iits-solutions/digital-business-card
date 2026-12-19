"use client";

type ActivateNFCButtonProps = {
  profileId: string;
};

export default function ActivateNFCButton({
  profileId,
}: ActivateNFCButtonProps) {
  const handleActivate = async () => {
    const response = await fetch(
      `/api/business-profiles/${profileId}/activate-nfc`,
      {
        method: "POST",
      }
    );

    const result = await response.json();

    if (response.ok) {
      alert(result.message);
      window.location.reload();
    } else {
      alert(result.error);
    }
  };

  return (
    <button
      onClick={handleActivate}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
    >
      Activate on NFC
    </button>
  );
}