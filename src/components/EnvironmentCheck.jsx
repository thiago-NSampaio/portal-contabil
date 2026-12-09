import React, { useState } from 'react';
import { Check } from '@untitledui/icons';

export default function EnvironmentCheck() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="setup-check">
      <button className="setup-check__button" type="button" onClick={() => setConfirmed(true)}>
        <Check width={20} height={20} aria-hidden="true" />
        Testar ambiente
      </button>
      <p className="setup-status" role="status">
        {confirmed && 'Ambiente funcionando.'}
      </p>
    </div>
  );
}
