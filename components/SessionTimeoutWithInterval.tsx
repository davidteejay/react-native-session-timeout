import { useEffect, useRef, useState } from "react";
import {
  Alert,
  AppState,
  PanResponder,
  PanResponderInstance,
  View,
} from "react-native";

const MAX_INACTIVE_TIME = 180; // 3 minutes
const MAX_ADDITIONAL_TIME = 15; // 15 seconds to confirm

const SessionTimer: React.FC<React.PropsWithChildren> = ({ children }) => {
  // Replace this with your own implementation for authentication state
  const isAuthenticated = true;
  const timerId = useRef<NodeJS.Timeout | null>(null);

  const [inactiveTime, setInactiveTime] = useState(0);

  useEffect(() => {
    return () => {
      if (timerId.current) {
        clearInterval(timerId.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!__DEV__) {
      if (isAuthenticated) {
        startTimer();
        setInactiveTime(0); // Reset counter when authenticated
      } else {
        if (timerId.current) {
          clearInterval(timerId.current);
          timerId.current = null; // Clear the reference
        }
        setInactiveTime(0);
      }
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (inactiveTime > MAX_INACTIVE_TIME) {
      Alert.alert(
        "Session Timeout",
        "You will be logged out soon due to inactivity.",
        [
          {
            text: "Stay Logged In",
            onPress: () => {
              setInactiveTime(0);
            },
          },
          {
            text: "Log Out",
            onPress: () => {
              // here, write the code you want to run after the inactivity
            },
            style: "destructive",
          },
        ],
        { cancelable: false }
      );
    }

    if (inactiveTime === MAX_INACTIVE_TIME + MAX_ADDITIONAL_TIME) {
      // here, write the code you want to run after the inactivity
    }
  }, [inactiveTime]);

  // Start the timer once when authenticated
  const startTimer = () => {
    if (isAuthenticated && !timerId.current) {
      timerId.current = setInterval(() => {
        setInactiveTime((prev) => prev + 1);
      }, 1000);
    }
  };

  // Reset only the counter (not the timer)
  const resetCounter = () => {
    if (isAuthenticated) {
      setInactiveTime(0);
    }
  };

  // Keep a ref to the latest resetCounter function
  const resetCounterRef = useRef(resetCounter);
  resetCounterRef.current = resetCounter;

  useEffect(() => {
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === "active") {
        resetCounterRef.current(); // Reset counter when app becomes active
      }
    };

    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );
    return () => subscription?.remove();
  }, []);

  const panResponder = useRef<PanResponderInstance>(
    PanResponder.create({
      onStartShouldSetPanResponderCapture: () => {
        resetCounterRef.current();
        return false;
      },
      onMoveShouldSetPanResponderCapture: () => {
        resetCounterRef.current();
        return false;
      },
      onPanResponderGrant: () => {
        resetCounterRef.current();
      },
      onPanResponderMove: () => {
        resetCounterRef.current();
      },
      onPanResponderEnd: () => {
        resetCounterRef.current();
      },
      onPanResponderTerminate: () => {
        resetCounterRef.current();
      },
      onStartShouldSetPanResponder: () => {
        resetCounterRef.current();
        return false;
      },
      onMoveShouldSetPanResponder: () => {
        resetCounterRef.current();
        return false;
      },
    })
  ).current;

  return (
    <View style={{ flex: 1 }} {...panResponder.panHandlers}>
      {children}
    </View>
  );
};

export default SessionTimer;
