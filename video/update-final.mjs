import fs from 'node:fs';
const p='video/src/film.tsx';let s=fs.readFileSync(p,'utf8');
s=s.replace('zoom?:number}', 'zoom?:number,origin?:string}').replace("zoom=1})", "zoom=1,origin='center center'})");
s=s.replace("[1,zoom]", "[zoom>1.4?1.4:1,zoom]").replace("transformOrigin:'center center'","transformOrigin:origin");
s=s.replace('Linear + Asana','Live changelog');
s=s.replace("<Sequence name=\"Immediate hook\" from={0} durationInFrames={5*fps}>","<Sequence name=\"Immediate hook\" from={0} durationInFrames={3*fps}>");
const cut=s.indexOf('<Sequence name="Integration explained"');
s=s.slice(0,cut)+`<Sequence name="Integration explained" from={3*fps} durationInFrames={4*fps}><Flow/></Sequence>
<Sequence name="Start the real run" from={7*fps} durationInFrames={8*fps}><Shot start={timing.workspace} title="Choose a source. Start the research." caption="A focused use case: competitor product launches, collected into Airtable."/></Sequence>
<Sequence name="Live execution" from={15*fps} durationInFrames={9*fps}><Shot start={timing.activity} rate={(timing.success-timing.activity)/9} title="TinyFish takes on the web work." caption="Actual server events. The live request returns structured product updates." tag={\`ACTUAL CAPTURE · \${((timing.success-timing.activity)/9).toFixed(2)}× SPEED\`}/></Sequence>
<Sequence name="Verified output" from={24*fps} durationInFrames={7*fps}><Shot start={timing.success} title="Three updates. Verified in Airtable." caption="Every successful write is read back and checked against the extracted fields."/></Sequence>
<Sequence name="Readable results" from={31*fps} durationInFrames={8*fps}><Shot start={timing.presentation} title="The launch. The context. The source." caption="A readable review queue, with a direct link to the original release note." zoom={1.05}/></Sequence>
<Sequence name="Exact saved fields" from={39*fps} durationInFrames={8*fps}><Shot start={timing.receipt} title="Inspect the evidence behind the checkmark." caption="The saved-field receipt contains the actual values returned by Airtable." zoom={1.08}/></Sequence>
<Sequence name="Actual Airtable destination" from={47*fps} durationInFrames={14*fps}><Shot start={timing.airtable} title="And here it is. In Airtable." caption="Real record. Original source. Actual check time. No reconstructed interface." zoom={1.8} origin="center 28%"/></Sequence>
<Sequence name="Team value" from={61*fps} durationInFrames={7*fps}><Shot start={timing.presentation} title="Less copying. More context for your team." caption="Review competitor launches where your team already organizes its work." tag="SAME RUN · RESULT REVIEW" zoom={1.05}/></Sequence>
<Sequence name="Memorable close" from={68*fps} durationInFrames={7*fps}><Closing/></Sequence>
</Track></AbsoluteFill>};
`;
fs.writeFileSync(p,s);
