document.getElementById("verifyBtn").onclick = () => {
	const clientId = "1246867098526023820";
	const redirect = encodeURIComponent("https://dbt-auth.dannyuk-f92.workers.dev/callback");
	const scopes = encodeURIComponent("identify guilds.members.read");

    const url =
      `https://discord.com/oauth2/authorize?client_id=${clientId}` +
      `&redirect_uri=${redirect}` +
      `&response_type=code` +
      `&scope=${scopes}`;

    window.location.href = url;
};