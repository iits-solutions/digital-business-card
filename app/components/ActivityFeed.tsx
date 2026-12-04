import { Eye, QrCode, Nfc, Users, Activity as ActivityIcon } from "lucide-react";

interface Activity {

  id: string;

  type: string;

  message: string;

  createdAt: Date;

}

export default function ActivityFeed({
  activities,
}: {
  activities: Activity[];
}) {

  return (

    <div className="w-full">

        <div className="space-y-4">

        {activities.length ? (

          activities.map((activity) => (

            <div
              key={activity.id}
              className="bg-slate-50 rounded-xl p-4 border border-slate-100"
            >

              <div className="flex items-center justify-between gap-4">

                <div>

                  <p className="font-medium">

                    {activity.message}

                  </p>

                  <p className="text-sm text-slate-500 mt-1">

                    {new Date(
                      activity.createdAt
                    ).toLocaleString()}

                  </p>

                </div>

                <div className="shrink-0 w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">

                  {activity.type ===
                  "PROFILE_VIEW"
                    ? <Eye size={19} />
                    : activity.type ===
                      "QR_SCAN"
                    ? <QrCode size={19} />
                    : activity.type ===
                      "NFC_TAP"
                    ? <Nfc size={19} />
                    : activity.type ===
                      "NEW_LEAD"
                    ? <Users size={19} />
                    : <ActivityIcon size={19} />}

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="text-slate-500">

            No recent activity yet.

          </div>

        )}

      </div>

    </div>
  );
}