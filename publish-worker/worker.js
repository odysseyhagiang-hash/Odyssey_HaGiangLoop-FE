// Deploy separately from the website. PUBLISH_JOB_KEY is a Worker secret.
export default {
  async scheduled(_event, env, context) {
    context.waitUntil((async () => {
      if (!env.PUBLISH_JOB_KEY) throw new Error('Missing publication job key');
      let lastError;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const response = await fetch('https://odyssey-hagiangloop-be-lzuu.onrender.com/api/internal/publish-due', { method: 'POST', headers: { 'X-Publish-Key': env.PUBLISH_JOB_KEY }, signal: AbortSignal.timeout(90000) });
          if (!response.ok) throw new Error(`Publication job HTTP ${response.status}`);
          const result = await response.json();
          if (!result.success) throw new Error('Publication job did not confirm success');
          console.log(JSON.stringify({ event: 'publication-check', published: result.data.published }));
          return;
        } catch (err) { lastError = err; }
      }
      throw lastError;
    })());
  },
  async fetch() { return new Response('Not found', { status: 404 }); },
};
