'use client';
import { useState } from 'react';

// The endpoint URL is a placeholder until a launch endpoint is chosen (D11).
const CODE = `import os
from openai import OpenAI

client = OpenAI(
    base_url="https://<neocloudz-token-factory-endpoint>/v1",
    api_key=os.environ["NEOCLOUDZ_API_KEY"],
)

resp = client.chat.completions.create(
    model="gpt-oss-120b",
    messages=[{"role": "user", "content": record["text"]}],
)`;

export default function CodeSnippet() {
  const [done, setDone] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(CODE); setDone(true); setTimeout(() => setDone(false), 1500); } catch { setDone(false); }
  }
  return (
    <div className="code">
      <div className="code-bar">
        <span>OpenAI-compatible, Python</span>
        <button className="btn btn-ghost copy" onClick={copy}>{done ? 'Copied' : 'Copy'}</button>
      </div>
      <pre><code>
<span className="k">import</span> os{'\n'}<span className="k">from</span> openai <span className="k">import</span> OpenAI{'\n\n'}client = OpenAI({'\n'}    base_url=<span className="s">"https://&lt;neocloudz-token-factory-endpoint&gt;/v1"</span>,{'\n'}    api_key=os.environ[<span className="s">"NEOCLOUDZ_API_KEY"</span>],{'\n'}){'\n\n'}resp = client.chat.completions.create({'\n'}    model=<span className="s">"gpt-oss-120b"</span>,{'\n'}    messages=[{'{'}<span className="s">"role"</span>: <span className="s">"user"</span>, <span className="s">"content"</span>: record[<span className="s">"text"</span>]{'}'}],{'\n'}){'\n'}<span className="c"># Endpoint URL set once the launch endpoint is confirmed</span>
      </code></pre>
    </div>
  );
}
