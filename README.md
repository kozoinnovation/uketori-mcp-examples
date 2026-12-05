# Uketori MCP examples

Uketori helps web creators go from a client's brief to a working contact form. Draft and preview the form in chat, publish it, embed it in WordPress, and hand off inquiry notifications to the client's phone.

[Try a public form demo](https://uketori.app/en/examples/web-creator) · [Connect Uketori to AI](https://uketori.app/en/mcp) · [Open Uketori in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b100cfe04cc8191a91126b21f55d1fb)

## Try the sample

This example uses a fictional renovation studio. The same [form definition](examples/renovation-form.json) provides the data for the local demo and the arguments for the Uketori MCP preview tool.

~~~sh
git clone https://github.com/kozoinnovation/uketori-mcp-examples.git
cd uketori-mcp-examples
node examples/check-mcp.mjs
python3 -m http.server 8765 --bind 127.0.0.1
~~~

The Node.js 22+ check contacts Uketori's live MCP endpoint and verifies its OAuth challenge, discovery documents, and preview permission. Open the [local form](http://127.0.0.1:8765/examples/form-preview.html), choose **Other** to reveal a follow-up field, and submit fictional details. The browser displays the simulated submission as JSON.

## Make a preview through MCP

In a remote MCP client, connect to **https://uketori.app/api/mcp** using Streamable HTTP and OAuth. Use your own Uketori account and grant the preview permission, **sandbox:preview**. The [connection guide](https://uketori.app/en/mcp) lists supported setup flows.

In a tool inspector, pass [renovation-form.json](examples/renovation-form.json) as the arguments for **preview_form**. In a chat client with the connector enabled, try this prompt.

> Use Uketori to preview a contact form for Northline Renovation Studio, a fictional contractor. Ask for a name, an email address, the project type, and project details. For the Other project type, ask for a short description. Show the preview before saving.

The tool creates a temporary preview and returns a signed-in URL for that revision. Use the same preview ID and latest revision when editing it.

## Embed a published form in WordPress

Copy the form ID from Uketori's installation screen. Replace **YOUR_PUBLISHED_FORM_ID** in the command with that ID, then paste the output into a WordPress **Custom HTML** block.

~~~sh
node examples/wordpress-embed.mjs YOUR_PUBLISHED_FORM_ID
~~~

## What we want to build with Grok

We want a web creator to tell Grok Bot what their client needs, review the Uketori preview, and publish the form. The next steps are to return the WordPress embed, walk the client through private receiver setup, and verify delivery with a synthetic notification.

To try the connection in Grok Bot desktop, open **Connect apps → Add a custom connector**, choose **Remote HTTPS**, and enter **https://uketori.app/api/mcp**. After authorizing your account, ask Uketori to list your forms. If the granted permissions include **sandbox:preview**, try the preview prompt above. [Grok Bot's custom connector instructions](https://docs.grok.com/grok-bot/computer-and-apps#connect-an-app)

The Grok Bot test plan starts with OAuth and a preview in a sample workspace. Then it checks the in-chat preview, the user's confirmation at publication, and the difference between a test notification being accepted and opened. The published ChatGPT integration provides a working reference for this workflow. [Grok Bot's MCP support](https://docs.grok.com/grok-bot/mcp)
