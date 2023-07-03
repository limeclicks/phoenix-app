import { useEffect, useState } from 'react';

type Status = {
  loaded: boolean;
  error: boolean;
};

const useScript = (src: string): Status => {
  // State to store loaded status
  const [status, setStatus] = useState<Status>({
    loaded: false,
    error: false,
  });

  useEffect(() => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);

    if (!script) {
      script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => setStatus({ loaded: true, error: false });
      script.onerror = () => setStatus({ loaded: true, error: true });
      document.body.appendChild(script);
    }
  }, [src]); 

  return status;
};

export default useScript;
