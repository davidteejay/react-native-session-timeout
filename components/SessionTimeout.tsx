import { useEffect, useRef } from "react";
import { PanResponder, PanResponderInstance, View } from "react-native";

const MAX_INACTIVE_TIME = 180; // 3 minutes

export const SessionTimeout: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const timerId = useRef<NodeJS.Timeout>(null);
  // Replace this with your own implementation for authentication state
  const isAuthenticated = true;

  const resetTimer = () => {
    if (timerId.current) {
      clearTimeout(timerId.current);
    }

    timerId.current = setTimeout(() => {
      // here, write the code you want to run after the inactivity
    }, MAX_INACTIVE_TIME);
  };

  useEffect(() => {
    if (isAuthenticated) {
      resetTimer();
    } else if (timerId.current) {
      clearTimeout(timerId.current);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    return () => {
      if (timerId.current) {
        clearTimeout(timerId.current);
      }
    };
  }, []);

  // Keep a ref to the latest resetTimer function
  const resetTimerRef = useRef(resetTimer);
  resetTimerRef.current = resetTimer;

  const panResponder = useRef<PanResponderInstance>(
    PanResponder.create({
      onStartShouldSetPanResponderCapture: () => {
        resetTimerRef.current();
        return false;
      },
      onMoveShouldSetPanResponderCapture: () => {
        resetTimerRef.current();
        return false;
      },
      onPanResponderGrant: () => {
        resetTimerRef.current();
      },
      onPanResponderMove: () => {
        resetTimerRef.current();
      },
      onPanResponderEnd: () => {
        resetTimerRef.current();
      },
      onPanResponderTerminate: () => {
        resetTimerRef.current();
      },
      onStartShouldSetPanResponder: () => {
        resetTimerRef.current();
        return false;
      },
      onMoveShouldSetPanResponder: () => {
        resetTimerRef.current();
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
