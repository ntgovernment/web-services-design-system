import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";var n,r,i,a,o,s,c;function l(){return(l=e((()=>{n={title:`CSS Components/Layout`,parameters:{noContentArea:!0}},r=t(``,{componentCustomisation:{modifiers:[`background: alt`]}}),i=t(``,{componentCustomisation:{modfiers:[`spacious`]}}),a=t(``,{componentCustomisation:{modifiers:[`fullwidth background`,`background: alt`,`spacious`]}}),o={render:()=>`
    <p style="opacity:.5;text-align:center"><code>.content-area</code> is the node that page content goes into.</p>
    <br>
    <div class="content-area">
        <div class="content" style="border: 1px solid var(--clr-border-subtle)"${r}>
            <p><strong>Explaination</strong></p>
            
            <p><code>.content-area</code> needs to works consistently for any inner content including textnaodes</p>
            <p>Expected behaviour:</p>
            <ul>
                <li>A single consistent padding</li>
                <li>
                    <code>[data-component]</code> and <code>.content</code> will have matching 
                    inline padding and negative inline margin to acheive text align consistency.
                    <br> if they are <code>> :first-child</code> / <code>> :last-child</code> they will
                    have appropriate negative block margin into parents padding. 
                </li>
                <li>At larger widths <code>.content-area</code> will appear as column</li>
                <li>Components marked for fullwidth-background will have the chosen color background full width.</li>
            </ul> 
        </div>
        textnode
        <p>tag</p>
        <div data-component>
            this has <code>data-component</code>
        </div>
        <div data-component ${r}>
            this has <code>${r}</code>
        </div>
        <div data-component ${i} >
            this has <code>${i}</code>
        </div>
        <div data-component ${a} >
            this has <code>${a}</code>
        </div>
    </div>
    `},s={render:()=>`
    <style>
        .with-sidebar {
            outline: 1px dotted magenta;
            * {
                outline: 1px dotted cyan;
            }
        }
    </style>
    
    <p style="opacity:.5;text-align:center">
        The following demonstrates sidebar layout, with multiple content types all aligning.
    </p>

    <div class="content-area with-sidebar">
        <div class="content-area">
            text node
            <p>p tag</p>
            <div data-component>[data-component]</div>
            <div class="content">.content</div>
            <p>Structure is as follows</p>
            <pre><code>
.content-area.with-sidebar
    > .content-area
        // normal .content-area rules apply
    > .sidebar.content-area
        // normal .content-area rules apply
            </code></pre>
            <div data-component data-cc="fullwidth background|background: alt">
                should not take on full width style
            </div>
        </div>
        <div class="sidebar content-area">
            text node
            <p>p tag</p>
            <div data-component>[data-component]</div>
            <div class="content">.content</div>
        </div>
    </div>
    `},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => /*html*/\`
    <p style="opacity:.5;text-align:center"><code>.content-area</code> is the node that page content goes into.</p>
    <br>
    <div class="content-area">
        <div class="content" style="border: 1px solid var(--clr-border-subtle)"\${modAttrAltBg}>
            <p><strong>Explaination</strong></p>
            
            <p><code>.content-area</code> needs to works consistently for any inner content including textnaodes</p>
            <p>Expected behaviour:</p>
            <ul>
                <li>A single consistent padding</li>
                <li>
                    <code>[data-component]</code> and <code>.content</code> will have matching 
                    inline padding and negative inline margin to acheive text align consistency.
                    <br> if they are <code>> :first-child</code> / <code>> :last-child</code> they will
                    have appropriate negative block margin into parents padding. 
                </li>
                <li>At larger widths <code>.content-area</code> will appear as column</li>
                <li>Components marked for fullwidth-background will have the chosen color background full width.</li>
            </ul> 
        </div>
        textnode
        <p>tag</p>
        <div data-component>
            this has <code>data-component</code>
        </div>
        <div data-component \${modAttrAltBg}>
            this has <code>\${modAttrAltBg}</code>
        </div>
        <div data-component \${modAttrSpacious} >
            this has <code>\${modAttrSpacious}</code>
        </div>
        <div data-component \${modAttrFullWidth} >
            this has <code>\${modAttrFullWidth}</code>
        </div>
    </div>
    \`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => /*html*/\`
    <style>
        .with-sidebar {
            outline: 1px dotted magenta;
            * {
                outline: 1px dotted cyan;
            }
        }
    </style>
    
    <p style="opacity:.5;text-align:center">
        The following demonstrates sidebar layout, with multiple content types all aligning.
    </p>

    <div class="content-area with-sidebar">
        <div class="content-area">
            text node
            <p>p tag</p>
            <div data-component>[data-component]</div>
            <div class="content">.content</div>
            <p>Structure is as follows</p>
            <pre><code>
.content-area.with-sidebar
    > .content-area
        // normal .content-area rules apply
    > .sidebar.content-area
        // normal .content-area rules apply
            </code></pre>
            <div data-component data-cc="fullwidth background|background: alt">
                should not take on full width style
            </div>
        </div>
        <div class="sidebar content-area">
            text node
            <p>p tag</p>
            <div data-component>[data-component]</div>
            <div class="content">.content</div>
        </div>
    </div>
    \`
}`,...s.parameters?.docs?.source}}},c=[`Default`,`WithSidebar`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => /*html*/\`
    <p style="opacity:.5;text-align:center"><code>.content-area</code> is the node that page content goes into.</p>
    <br>
    <div class="content-area">
        <div class="content" style="border: 1px solid var(--clr-border-subtle)"\${modAttrAltBg}>
            <p><strong>Explaination</strong></p>
            
            <p><code>.content-area</code> needs to works consistently for any inner content including textnaodes</p>
            <p>Expected behaviour:</p>
            <ul>
                <li>A single consistent padding</li>
                <li>
                    <code>[data-component]</code> and <code>.content</code> will have matching 
                    inline padding and negative inline margin to acheive text align consistency.
                    <br> if they are <code>> :first-child</code> / <code>> :last-child</code> they will
                    have appropriate negative block margin into parents padding. 
                </li>
                <li>At larger widths <code>.content-area</code> will appear as column</li>
                <li>Components marked for fullwidth-background will have the chosen color background full width.</li>
            </ul> 
        </div>
        textnode
        <p>tag</p>
        <div data-component>
            this has <code>data-component</code>
        </div>
        <div data-component \${modAttrAltBg}>
            this has <code>\${modAttrAltBg}</code>
        </div>
        <div data-component \${modAttrSpacious} >
            this has <code>\${modAttrSpacious}</code>
        </div>
        <div data-component \${modAttrFullWidth} >
            this has <code>\${modAttrFullWidth}</code>
        </div>
    </div>
    \`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => /*html*/\`
    <style>
        .with-sidebar {
            outline: 1px dotted magenta;
            * {
                outline: 1px dotted cyan;
            }
        }
    </style>
    
    <p style="opacity:.5;text-align:center">
        The following demonstrates sidebar layout, with multiple content types all aligning.
    </p>

    <div class="content-area with-sidebar">
        <div class="content-area">
            text node
            <p>p tag</p>
            <div data-component>[data-component]</div>
            <div class="content">.content</div>
            <p>Structure is as follows</p>
            <pre><code>
.content-area.with-sidebar
    > .content-area
        // normal .content-area rules apply
    > .sidebar.content-area
        // normal .content-area rules apply
            </code></pre>
            <div data-component data-cc="fullwidth background|background: alt">
                should not take on full width style
            </div>
        </div>
        <div class="sidebar content-area">
            text node
            <p>p tag</p>
            <div data-component>[data-component]</div>
            <div class="content">.content</div>
        </div>
    </div>
    \`
}`,...s.parameters?.docs?.source}}}})))()}l();export{o as Default,s as WithSidebar,c as __namedExportsOrder,n as default};