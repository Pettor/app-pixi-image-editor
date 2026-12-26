import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-BAwY2PuK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,r as a}from"./useSetAtom-g0Mv_pEb.js";import{n as o,t as s}from"./HydrateAtoms-G9OgHllb.js";import{n as c,t as l}from"./FilterMenuAtoms-BNDq4hdz.js";import{a as u,n as d,o as f,t as p}from"./FilterDrawerController-CXzmRGZT.js";function m(){return(0,h.jsx)(a,{children:(0,h.jsx)(s,{atomValues:[[l,!0]],children:(0,h.jsx)(p,{})})})}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{r(),i(),c(),f(),d(),o(),h=t(),n(),{expect:g,fn:_}=__STORYBOOK_MODULE_TEST__,v={component:u,title:`Editor/Filter Drawer`},y={open:!0,blur:0,brightness:1,contrast:1,saturation:1,pixelate:0,red:1,green:1,blue:1,onFilterChange:_(),onClose:_()},b={args:y},x={args:{...y,open:!1}},S={args:y,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/close filters/i})),await g(y.onClose).toHaveBeenCalled()}},C={args:y,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`filter-drawer__rgb-reset`)),await g(y.onFilterChange).toHaveBeenCalledWith({red:1,green:1,blue:1})}},w={args:{...y,onFilterChange:_()},play:async({canvas:e,userEvent:t})=>{let n=e.getAllByTestId(`filter-slider__reset`);for(let e of n)await t.click(e);for(let n of[/brightness/i,/contrast/i,/saturation/i,/blur/i,/pixelate/i]){let r=e.getByRole(`slider`,{name:n});await t.click(r),await t.keyboard(`{ArrowRight}`)}for(let n of[/red/i,/green/i,/blue/i]){let r=e.getByRole(`slider`,{name:n});await t.click(r),await t.keyboard(`{ArrowLeft}`)}}},T={render:()=>(0,h.jsx)(m,{}),play:async({canvas:e,userEvent:t})=>{await g(e.getByRole(`button`,{name:/close filters/i})).toBeInTheDocument(),await t.click(e.getByRole(`button`,{name:/close filters/i}))}},E=[`Open`,`Closed`,`WithInteractions`,`WithRgbReset`,`WithAllFilterSliderResets`,`ControllerOpen`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, open: false },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", {
        name: /close filters/i,
      })
    );
    await expect(defaultArgs.onClose).toHaveBeenCalled();
  },
} satisfies Story`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("filter-drawer__rgb-reset"));
    await expect(defaultArgs.onFilterChange).toHaveBeenCalledWith({ red: 1, green: 1, blue: 1 });
  },
} satisfies Story`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, onFilterChange: fn() },
  play: async ({ canvas, userEvent }) => {
    // Click each FilterSlider reset button to cover onReset inline callbacks
    const resetButtons = canvas.getAllByTestId("filter-slider__reset");
    for (const button of resetButtons) {
      await userEvent.click(button);
    }
    // Use arrow keys on each FilterSlider's range input to cover onChange inline callbacks
    const sliderNames = [/brightness/i, /contrast/i, /saturation/i, /blur/i, /pixelate/i];
    for (const name of sliderNames) {
      const slider = canvas.getByRole("slider", { name });
      await userEvent.click(slider);
      await userEvent.keyboard("{ArrowRight}");
    }
    // Use arrow keys on raw RGB range inputs to cover their inline onChange callbacks
    for (const name of [/red/i, /green/i, /blue/i]) {
      const slider = canvas.getByRole("slider", { name });
      await userEvent.click(slider);
      await userEvent.keyboard("{ArrowLeft}");
    }
  },
} satisfies Story`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <FilterDrawerControllerOpen />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: /close filters/i })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /close filters/i }));
  },
} satisfies StoryObj<typeof FilterDrawerControllerOpen>`,...T.parameters?.docs?.source}}}})))()}D();export{x as Closed,T as ControllerOpen,b as Open,w as WithAllFilterSliderResets,S as WithInteractions,C as WithRgbReset,E as __namedExportsOrder,v as default};