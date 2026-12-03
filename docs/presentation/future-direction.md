# Future direction: custom flowers with a local model

This is a proposal, not a feature Petal currently implements. It revisits the original generation ambition in PLAN.md while keeping the current designed library available.

1. Parse an English request into explicit flower quantities, attributes and edits using a locally hosted LLM.
2. For a custom flower, propose a bounded declarative head recipe. Keep connectors and shared preview/print geometry under application control. A free-form CAD generator is a broader alternative, with a larger validation and execution boundary.
3. Keep the draft private while it is previewed and checked for valid parameters, finite geometry, mesh closure and supported part structure. Passing automatic checks does not establish that a flower looks good.
4. Let the creator approve the draft, then submit it separately for maintainer review. Do not publish every model output automatically.
5. Approved entries become versioned library designs that everyone can access and remix. Retain the recipe, author/attribution, parent design, model/prompt version, validation result and human review decision.

The first experiment should use a fixed labeled request set to compare exact parsing edits with today's rules. Evaluate genuinely new flower recipes separately for validity and human acceptance. Record failed outputs and latency on the intended local hardware. Better aesthetics, reliable instruction following and acceptable local speed have not yet been demonstrated. No specific model, account service or public hosting provider is assumed by this proposal.


December 3 review: the committed SPECIES table now contains eight designs. The proposed model remains future work. Evaluate parsing by comparing exact expected edits on a labeled set, with exceptions and invalid requests included. Evaluate generation separately through recipe validity and reviewer acceptance. The creator's private preview does not itself authorize public publication; a maintainer approves shared entries.
