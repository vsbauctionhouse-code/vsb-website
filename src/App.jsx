import { useLocation, matchPath } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import  { Toaster,toast } from "react-hot-toast";
import Approutes from "./routes/AppRoutes";
import { socket } from "./services/socket/socketconfig";
import { useContext, useEffect } from "react";
import { AuthContext } from "./context/AuthContext";
import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "./firebase";

function App() {
  const location = useLocation();
  const { getFcmToken } = useContext(AuthContext);

  const FcmAccessTokens =
    "BBZUiU0hDA1FmHoy-kZqye_Oq1_4Aru8no8gFmQeeNAlGA2QOAlxniv0VUPG-oI4nhz3qELBopcl3iwdjj-GlJI";


  const hideLayoutPaths = [
    // '/login',
    //'/register',
    //'/otp',

  ];


  const shouldHide = hideLayoutPaths.some((path) =>
    matchPath({ path, exact: true }, location.pathname)
  );

  const showLayout = !shouldHide;

  useEffect(() => {

    const handleConnect = () => {
      console.log('[Socket] Connected successfully! ID:', socket.id);
    };

    const handleDisconnect = (reason) => {
      console.warn('[Socket] Disconnected. Reason:', reason);
    };

    const handleConnectError = (error) => {
      console.error('[Socket] Connection error:', error.message);
    };

    // Client-side event listeners
    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);

    // Manually initiate connection because autoConnect is set to false
    if (!socket.connected) {
      socket.connect();
    }
  }), []




  useEffect(() => {
    const requestPermissionAndToken = async () => {
      try {
        const currentPermission = Notification.permission;
        // Already granted → directly get FCM token
        if (currentPermission === "granted") {
          const token = await getToken(messaging, {
            vapidKey: FcmAccessTokens,
          });
          console.log("token", token)
          if (token) {
            getFcmToken(token);
          }

          return;
        }

        // Permission already denied → don't show custom popup again
        if (currentPermission === "denied") {
          return;
        }

        // Check if our custom popup was already shown
        const notificationPromptShown =
          localStorage.getItem("notificationPromptShown");

        if (notificationPromptShown === "true") {
          return;
        }

        // Mark as shown BEFORE displaying popup
        localStorage.setItem(
          "notificationPromptShown",
          "true"
        );

        const permission =
          await Notification.requestPermission();

        if (permission === "granted") {
          const token = await getToken(messaging, {
            vapidKey: FcmAccessTokens,
          });

          if (token) {
            getFcmToken(token);
          }
        }
      } catch (error) {
        console.error(
          "Error getting FCM token:",
          error
        );
      }
    };

    requestPermissionAndToken();
  }, []);

  useEffect(() => {
    const handleMessage = (payload) => {
      //console.log("Message received. ", payload);

      toast.custom((t) => (
        <div className="flex items-center gap-3 w-full max-w-sm bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
          {/* Avatar Container */}
          <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            <img src='/favicon.png' className="w-10 h-10" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate m-0">
              {payload?.notification?.title || "New Notification"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate m-0 mt-0.5">
              {payload?.notification?.body || ""}
            </p>
          </div>
        </div>
      ));
    };

    const unsubscribe = onMessage(messaging, handleMessage);
    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <>
      <div className="pt-18">
        <Toaster position="top-right" />

        {showLayout && <Navbar />}

        <Approutes />

        {showLayout && <Footer />}
      </div>
    </>
  );
}

export default App;