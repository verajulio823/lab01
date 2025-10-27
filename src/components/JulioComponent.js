import React, { useState } from 'react';

function JulioComponent() {
    const [message, setMessage] = useState('');

    const handleClick = () => {
        setMessage('Hola laboratorio 01');
    };

    return (
        <div>
            <button onClick={handleClick}>Click me</button>
            <p>{message}</p>
        </div>
    );
}

export default JulioComponent;