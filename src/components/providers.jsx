"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import RequestDialog from "./requestDialog";
import LearningDialog from "./learningDialog";

const UIContext = createContext(null);

/** Opens the site-wide dialogs: openRequest("contact" | "enrol" | "mentor", course). */
export const useUI = () => useContext(UIContext);

export default function Providers({ courses, lessons, children }) {
  const [request, setRequest] = useState(null);
  const [learning, setLearning] = useState(false);

  const openRequest = useCallback(
    (type, course = "") => setRequest({ type, course }),
    []
  );
  const value = useMemo(
    () => ({ openRequest, openLearning: () => setLearning(true) }),
    [openRequest]
  );

  return (
    <UIContext value={value}>
      {children}
      <RequestDialog
        request={request}
        courses={courses}
        onClose={() => setRequest(null)}
      />
      <LearningDialog
        open={learning}
        lessons={lessons}
        onClose={() => setLearning(false)}
      />
    </UIContext>
  );
}
