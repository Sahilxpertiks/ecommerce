import React, { Suspense, useEffect, useState } from "react";


const Spinner = () => (
  <div className="spinner">
    <style>{`
      .spinner {
        width: 50px;
        height: 50px;
        border: 5px solid #eee;
        border-top: 5px solid #D10024;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 100px auto;
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);


const DelayedSuspense = ({ children, delay = 3000 }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!ready) {
    return <Spinner />;
  }

  return <Suspense fallback={<Spinner />}>{children}</Suspense>;
};

export default DelayedSuspense;
