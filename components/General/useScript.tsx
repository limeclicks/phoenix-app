// hooks/useScript.tsx
import { useEffect } from 'react';

interface ScriptOptions {
  [key: string]: boolean;
}

const useScript = (source: string, options: ScriptOptions = {}) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = source;
    script.async = true;

    Object.entries(options).forEach(([key, value]) => {
      if (value === false) {
        script[key] = false;
      } else {
        script[key] = value;
      }
    });

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [source]);
};

export default useScript;
