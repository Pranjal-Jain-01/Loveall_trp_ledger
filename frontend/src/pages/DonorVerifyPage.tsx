import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


export default function DonorVerifyPage() {
  const [token, setToken] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (token.trim()) {
      navigate(`/donor/trace/${encodeURIComponent(token.trim())}`);
    }
  }

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface rounded-2xl border border-default p-8 shadow-sm">

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-17 h-17 rounded-2xl text-brand-600 mb-4">
            <img
                src="https://static.wixstatic.com/media/58c833_e41b73b444b142959c9ee024374a5ca5~mv2.png/v1/crop/x_112,y_0,w_869,h_557/fill/w_166,h_110,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Love%20All%20Logo_Black_text.png"
                alt="LoveAll Logo"
                 className="h-15 w-15 object-contain"
                />
          </div>
        
          <p className="text-lg text-muted mt-0.5 ">Transparency Ledger</p>
        </div>

        <h2 className="text-2xl font-bold text-ink text-center">Verify Your Donation</h2>

        <p className="text-muted text-center mt-3 mb-6">
          Enter your public receipt token to trace your donation.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="receipt-token"
              className="label"
            >
              Public Receipt Token
            </label>
            <input
              id="receipt-token"
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter your receipt token"
              className="input"
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-3 border-2 rounded-lg"
          >
   
            Verify & Trace Donation
          </button>
        </form>

        <p className="text-xs text-muted/50 text-center mt-6 rounded-sm">
          Secure and transparent donation tracking.
        </p>

      </div>
    </div>
  );
}