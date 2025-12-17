import React, { useState } from 'react';
const SwapView: React.FC = () => {
const [fromToken, setFromToken] = useState('ETH');
const [toToken, setToToken] = useState('USDC');
const [amount, setAmount] = useState(0);


const quote = (quotes as Quote[]).find(
q => q.from === fromToken && q.to === toToken
);


const output = quote ? amount * quote.rate : 0;


return (
<div style={{ maxWidth: 400, margin: 'auto' }}>
<h2>Token Swap (Mock)</h2>


<label>From</label>
<select value={fromToken} onChange={e => setFromToken(e.target.value)}>
<option>ETH</option>
<option>BTC</option>
<option>USDC</option>
</select>


<label>To</label>
<select value={toToken} onChange={e => setToToken(e.target.value)}>
<option>USDC</option>
<option>ETH</option>
<option>BTC</option>
</select>


<label>Amount</label>
<input
type="number"
value={amount}
onChange={e => setAmount(Number(e.target.value))}
/>


<p>Estimated Output: {output.toFixed(4)}</p>


<button disabled>Swap (Simulation)</button>
</div>
);
};


export default SwapView;