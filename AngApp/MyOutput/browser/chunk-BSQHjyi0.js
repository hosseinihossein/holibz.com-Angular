import{t as o}from"./chunk-DWjZ4J-c.js";import{t as a}from"./chunk-BO8N51qY.js";import{t as p}from"./chunk-vAsHw8_Y.js";import{t as J}from"./chunk-Cq-jV-yn.js";import{n as be$1,r as fe,t as Ze}from"./chunk-N1ajJY_k.js";import{t as C}from"./chunk-BH5t2zvK.js";import{t as T}from"./chunk-Bnj93IL1.js";import{t as A}from"./chunk-2RgcMPJ4.js";import{t as p$1}from"./chunk-BZquesGf.js";import{p as at,t as p$2}from"./main-UB2TRUEO.js";import{a as de,h as ue,i as ce,l as le,o as ge$1,t as Bt,u as me$1}from"./chunk-Bj7nJ9IT.js";import{D as Po,E as Pe,Ot as wm,Pt as yR,Q as aS,R as Wt,V as Xa,b as LN,dt as nf,et as an,i as BN,kt as wt,nt as au,st as gM,tt as at$1,wt as tr,xt as sf}from"./chunk-Cnasr_Aj.js";import{$t as as,Ar as vt,At as We,B as Jy,Br as zr,C as Fe,Cr as ub,Dr as vC,Er as v,Et as Vl,G as Ld,Ir as yw,K as MC,L as Jg,Ln as kd,M as Hr,Mn as jg,Mr as wC,Mt as Xg,N as IE,Nn as jl,On as iC,Or as vm,Ot as W,Rn as lC,Rr as zd,Sn as fw,Ut as _C,Wt as _D,Yt as ab,Zn as oV,_r as tV,b as En$1,cn as cm,d as CC,dn as db,en as at$2,f as Cc,fn as dm,g as Dt,gn as em,h as DC,hn as ee,j as Hg,k as Gr,mn as eb,mt as Sm,n as $l,nn as ay,nr as rV,pn as dv,pr as sr,qt as aC,rt as Qj,un as dC,ut as S,vr as tm,w as Fl,wr as um,xr as uC,xt as Ui,y as Em,zr as zj,zt as Ze$1}from"./chunk-BK3P4yzn.js";var j=(()=>{class n{_listeners=[];notify(e,t){for(let c of this._listeners)c(e,t)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>e!==t)}}ngOnDestroy(){this._listeners=[]}static ɵfac=function(t){return new(t||n)};static ɵprov=Gr({token:n,factory:n.ɵfac})}return n})();var hn=new S(`CdkAccordion`);var un=(()=>{class n{accordion=v(hn,{optional:!0,skipSelf:!0});_changeDetectorRef=v(tV);_expansionDispatcher=v(j);_openCloseAllSubscription=W.EMPTY;closed=new Ze$1;opened=new Ze$1;destroyed=new Ze$1;expandedChange=new Ze$1;id=v(at$1).getId(`cdk-accordion-child-`);get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let t=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,t)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Dt(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,t)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===t&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static ɵfac=function(t){return new(t||n)};static ɵdir=yw({type:n,selectors:[[`cdk-accordion-item`],[``,`cdkAccordionItem`,``]],inputs:{expanded:[2,`expanded`,`expanded`,rV],disabled:[2,`disabled`,`disabled`,rV]},outputs:{closed:`closed`,opened:`opened`,destroyed:`destroyed`,expandedChange:`expandedChange`},exportAs:[`cdkAccordionItem`],features:[ab([{provide:hn,useValue:void 0}])]})}return n})();var fn=new S(`MAT_ACCORDION`);var xn=new S(`MAT_EXPANSION_PANEL`);var Dn=(()=>{class n{_template=v(Hr);_expansionPanel=v(xn,{optional:!0});static ɵfac=function(t){return new(t||n)};static ɵdir=yw({type:n,selectors:[[`ng-template`,`matExpansionPanelContent`,``]]})}return n})();var yn=new S(`MAT_EXPANSION_PANEL_DEFAULT_OPTIONS`);var be=(()=>{class n extends un{_viewContainerRef=v(as);_animationsDisabled=Wt();_document=v(vt);_ngZone=v(Fe);_elementRef=v(zr);_renderer=v(Cc);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new Ze$1;afterCollapse=new Ze$1;_inputChanges=new ee;accordion=v(fn,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=v(at$1).getId(`mat-expansion-panel-header-`);constructor(){super();let e=v(yn,{optional:!0});this._expansionDispatcher=v(j),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?`expanded`:`collapsed`}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(dv(null),sr(()=>this.expanded&&!this._portal),En$1(1)).subscribe(()=>{this._portal=new tr(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,t=this._body.nativeElement;return e===t||t.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:t})=>{e===this._bodyWrapper?.nativeElement&&t===`grid-template-rows`&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this._transitionEndListener),e.classList.add(`mat-expansion-panel-animations-enabled`)},200)})}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`body`],t=[`bodyWrapper`],c=[[[`mat-expansion-panel-header`]],`*`,[[`mat-action-row`]]],u=[`mat-expansion-panel-header`,`*`,`mat-action-row`];function m(l,h){}return fw({type:n,selectors:[[`mat-expansion-panel`]],contentQueries:function(h,g,N){if(h&1&&um(N,Dn,5),h&2){let Ce;_C(Ce=MC())&&(g._lazyContent=Ce.first)}},viewQuery:function(h,g){if(h&1&&dm(e,5)(t,5),h&2){let N;_C(N=MC())&&(g._body=N.first),_C(N=MC())&&(g._bodyWrapper=N.first)}},hostAttrs:[1,`mat-expansion-panel`],hostVars:4,hostBindings:function(h,g){h&2&&Em(`mat-expanded`,g.expanded)(`mat-expansion-panel-spacing`,g._hasSpacing())},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,rV],togglePosition:`togglePosition`},outputs:{afterExpand:`afterExpand`,afterCollapse:`afterCollapse`},exportAs:[`matExpansionPanel`],features:[ab([{provide:fn,useValue:void 0},{provide:xn,useExisting:n}]),jg,IE],ngContentSelectors:u,decls:9,vars:4,consts:[[`bodyWrapper`,``],[`body`,``],[1,`mat-expansion-panel-content-wrapper`],[`role`,`region`,1,`mat-expansion-panel-content`,3,`id`],[1,`mat-expansion-panel-body`],[3,`cdkPortalOutlet`]],template:function(h,g){h&1&&(wC(c),CC(0),Ui(1,`div`,2,0)(3,`div`,3,1)(5,`div`,4),CC(6,1),Hg(7,m,0,0,`ng-template`,5),Fl(),CC(8,2),Fl()()),h&2&&(_D(),Jg(`inert`,g.expanded?null:``),_D(2),Xg(`id`,g.id),Jg(`aria-labelledby`,g._headerId),_D(4),Xg(`cdkPortalOutlet`,g._portal))},dependencies:[yR],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-expansion-container-text-color, var(--%NS%mat-sys-on-surface));
  border-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--%NS%mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--%NS%mat-expansion-container-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-expansion-container-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-expansion-container-text-weight, var(--%NS%mat-sys-body-large-weight));
  line-height: var(--%NS%mat-expansion-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  letter-spacing: var(--%NS%mat-expansion-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--%NS%mat-expansion-actions-divider-color, var(--%NS%mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2})})()}return n})();var vn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=yw({type:n,selectors:[[`mat-action-row`]],hostAttrs:[1,`mat-action-row`]})}return n})();var bn=(()=>{class n{panel=v(be,{host:!0});_element=v(zr);_focusMonitor=v(Po);_changeDetectorRef=v(tV);_parentChangeSubscription=W.EMPTY;constructor(){v(Pe).load(nf);let e=this.panel,t=v(yn,{optional:!0}),c=v(new ay(`tabindex`),{optional:!0}),u=e.accordion?e.accordion._stateChanges.pipe(sr(m=>!!(m.hideToggle||m.togglePosition))):We;this.tabIndex=parseInt(c||``)||0,this._parentChangeSubscription=Jy(e.opened,e.closed,u,e._inputChanges.pipe(sr(m=>!!(m.hideToggle||m.disabled||m.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(sr(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,`program`)),t&&(this.expandedHeight=t.expandedHeight,this.collapsedHeight=t.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:wm(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,t){e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[[[`mat-panel-title`]],[[`mat-panel-description`]],`*`],t=[`mat-panel-title`,`mat-panel-description`,`*`];function c(u,m){u&1&&(jl(0,`span`,1),zd(),jl(1,`svg`,2),tm(2,`path`,3),Vl()())}return fw({type:n,selectors:[[`mat-expansion-panel-header`]],hostAttrs:[`role`,`button`,1,`mat-expansion-panel-header`,`mat-focus-indicator`],hostVars:13,hostBindings:function(m,l){m&1&&cm(`click`,function(){return l._toggle()})(`keydown`,function(g){return l._keydown(g)}),m&2&&(Jg(`id`,l.panel._headerId)(`tabindex`,l.disabled?-1:l.tabIndex)(`aria-controls`,l._getPanelId())(`aria-expanded`,l._isExpanded())(`aria-disabled`,l.panel.disabled),vm(`height`,l._getHeaderHeight()),Em(`mat-expanded`,l._isExpanded())(`mat-expansion-toggle-indicator-after`,l._getTogglePosition()===`after`)(`mat-expansion-toggle-indicator-before`,l._getTogglePosition()===`before`))},inputs:{expandedHeight:`expandedHeight`,collapsedHeight:`collapsedHeight`,tabIndex:[2,`tabIndex`,`tabIndex`,u=>u==null?0:oV(u)]},ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-content`],[1,`mat-expansion-indicator`],[`xmlns`,`http://www.w3.org/2000/svg`,`viewBox`,`0 -960 960 960`,`aria-hidden`,`true`,`focusable`,`false`],[`d`,`M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z`]],template:function(m,l){m&1&&(wC(e),jl(0,`span`,0),CC(1),CC(2,1),CC(3,2),Vl(),iC(4,c,3,0,`span`,1)),m&2&&(Em(`mat-content-hide-toggle`,!l._showToggle()),_D(4),aC(l._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
  outline: 0;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--%NS%mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--%NS%mat-expansion-header-text-font, var(--%NS%mat-sys-title-medium-font));
  font-size: var(--%NS%mat-expansion-header-text-size, var(--%NS%mat-sys-title-medium-size));
  font-weight: var(--%NS%mat-expansion-header-text-weight, var(--%NS%mat-sys-title-medium-weight));
  line-height: var(--%NS%mat-expansion-header-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  letter-spacing: var(--%NS%mat-expansion-header-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--%NS%mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--%NS%mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--%NS%mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--%NS%mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--%NS%mat-expansion-header-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--%NS%mat-expansion-header-description-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2})})()}return n})();var _n=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=yw({type:n,selectors:[[`mat-panel-description`]],hostAttrs:[1,`mat-expansion-panel-header-description`]})}return n})();var Cn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=yw({type:n,selectors:[[`mat-panel-title`]],hostAttrs:[1,`mat-expansion-panel-header-title`]})}return n})();function En(n,r){if(n&1&&em(0,`img`,3,0),n&2){let e=DC();Xg(`ngSrc`,e.docImageUrl())}}var me=class n{docId=Qj.required();docService=v(a);docCardInfo=Xa(()=>this.docService.GetDocCardInfo_Url+this.docId());docImageUrl=at$2(()=>this.docService.getDocumentImage(this.docCardInfo.value()));appearance=Dt(`outlined`);constructor(){}raiseCard(){this.appearance.set(`raised`)}outlineCard(){this.appearance.set(`outlined`)}static ɵfac=function(e){return new(e||n)};static ɵcmp=fw({type:n,selectors:[[`app-document-mini-card`]],inputs:{docId:[1,`docId`]},decls:8,vars:6,consts:[[`mainImg`,``],[3,`mouseenter`,`mouseleave`,`appearance`],[2,`padding`,`4px`],[`mat-card-image`,``,`width`,`100`,`height`,`100`,`alt`,`document image`,3,`ngSrc`]],template:function(e,t){e&1&&(Ui(0,`mat-card`,1),cm(`mouseenter`,function(){return t.raiseCard()})(`mouseleave`,function(){return t.outlineCard()}),Ui(1,`mat-card-header`,2)(2,`mat-card-title`),eb(3),Fl()(),Ui(4,`mat-card-content`),iC(5,En,2,1,`img`,3),Ui(6,`p`),eb(7),Fl()()()),e&2&&(Xg(`appearance`,t.appearance()),_D(3),$l(` `,t.docCardInfo.value()?.title,` `),_D(2),aC(t.docImageUrl()?5:-1),_D(),Em(`display`,!t.docImageUrl()),_D(),$l(` `,t.docCardInfo.value()?.description,` `))},dependencies:[le,ue,aS,de,ce],styles:[`mat-card[_ngcontent-%COMP%]{width:100px;height:200px;transition:all .15s;position:relative}mat-card[_ngcontent-%COMP%]:hover{border:1px solid var(--%NS%mat-sys-outline-variant);width:150px}mat-card-title[_ngcontent-%COMP%]{font-size:14px;line-height:16px;text-align:center;font-weight:500}mat-card[_ngcontent-%COMP%]:hover   mat-card-title[_ngcontent-%COMP%]{text-align:center;font-weight:700}mat-card-content[_ngcontent-%COMP%]{height:200px;overflow:auto;padding:0;flex:1 1 auto}mat-card-content[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100px;object-fit:contain;transition:all .15s}mat-card[_ngcontent-%COMP%]:hover   mat-card-content[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{height:150px}mat-card-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{display:none;padding:0 4px;font-size:12px;line-height:14px;margin:0}mat-card[_ngcontent-%COMP%]:hover   mat-card-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], mat-card-content[_ngcontent-%COMP%]   p.display[_ngcontent-%COMP%]{display:block}`]})};var Nn=n=>[`/UserAccount/Profile`,n];function An(n,r){if(n&1&&em(0,`img`,3),n&2){let e=DC();Xg(`ngSrc`,e.shelfImageUrl())}}function On(n,r){n&1&&(Ui(0,`mat-icon`),eb(1,`newsstand`),Fl())}function kn(n,r){if(n&1&&em(0,`img`,5),n&2){let e=DC();Xg(`ngSrc`,e.ownerAvatarUrl())(`matTooltip`,e.ownerUsername())}}function Tn(n,r){if(n&1&&(Ui(0,`mat-icon`,6),eb(1,`account_circle`),Fl()),n&2){let e=DC();Xg(`matTooltip`,e.ownerUsername())}}function Ln(n,r){if(n&1){let e=vC();Ui(0,`app-document-mini-card`,10),cm(`click`,function(){let c=kd(e).$implicit,u=DC();return Ld(u.router.navigate([`/Document`,c]))}),Fl()}if(n&2){let e=r.$implicit;Xg(`docId`,e)}}var ge=class n{shelfId=Qj.required();shelfService=v(o);profileService=v(p$2);identityService=v(sf);router=v(an);docService=v(a);shelfCardInfo=Xa(()=>this.shelfService.GetShelfCardInfo_Url+this.shelfId());shelfImageUrl=at$2(()=>this.shelfService.getShelfImage(this.shelfCardInfo.value()));isMine=at$2(()=>this.identityService.isAuthenticated()&&this.shelfCardInfo.value()&&this.shelfCardInfo.value()?.ownerId===this.identityService.myIdentityInfo.value()?.id);otherOwnerUsername=Xa(()=>{if(this.shelfCardInfo.value())return this.isMine()?void 0:this.identityService.GetUsername_Url+this.shelfCardInfo.value()?.ownerId});ownerUsername=at$2(()=>this.shelfCardInfo.value()&&this.isMine()?this.identityService.myIdentityInfo.value()?.userName:this.otherOwnerUsername.value()?.username);otherOwnerAvatarUrl=Xa(()=>{if(this.shelfCardInfo.value())return this.isMine()?void 0:this.profileService.GetProfileInfo_Url+this.shelfCardInfo.value()?.ownerId},{parse:r=>r===null?void 0:r});ownerAvatarUrl=at$2(()=>this.shelfCardInfo.value()&&this.isMine()?this.profileService.getAvatarUrl(this.profileService.myProfileInfo.value()):this.profileService.getAvatarUrl(this.otherOwnerAvatarUrl.value()));docIds=Xa(()=>this.docService.GetDocIdsOfShelf_Url+this.shelfId());constructor(){}openShelf(){this.router.navigate([`/Shelf`,this.shelfId()])}static ɵfac=function(e){return new(e||n)};static ɵcmp=fw({type:n,selectors:[[`app-shelf-card`]],inputs:{shelfId:[1,`shelfId`]},decls:20,vars:8,consts:[[`hideToggle`,``,`expanded`,``],[`tagName`,`Shelf`,`iconName`,`newsstand`],[`matBadgePosition`,`above`,1,`icon-box`,3,`matBadge`],[`width`,`40`,`height`,`40`,`alt`,`shelf image`,3,`ngSrc`],[3,`routerLink`],[`id`,`owner-username`,`priority`,``,`width`,`40`,`height`,`40`,`alt`,`user image`,3,`ngSrc`,`matTooltip`],[2,`font-size`,`50px`,`width`,`50px`,`height`,`50px`,3,`matTooltip`],[1,`listOfDocs`],[2,`cursor`,`pointer`,3,`docId`],[`matButton`,``,3,`click`],[2,`cursor`,`pointer`,3,`click`,`docId`]],template:function(e,t){e&1&&(Ui(0,`mat-expansion-panel`,0),em(1,`app-card-tag`,1),Ui(2,`mat-expansion-panel-header`)(3,`mat-panel-title`)(4,`div`,2),iC(5,An,1,1,`img`,3)(6,On,2,0,`mat-icon`),Fl(),eb(7),Fl(),Ui(8,`mat-panel-description`)(9,`p`),eb(10),Fl()(),Ui(11,`a`,4),iC(12,kn,1,2,`img`,5)(13,Tn,2,1,`mat-icon`,6),Fl()(),Ui(14,`div`,7),uC(15,Ln,1,1,`app-document-mini-card`,8,lC),Fl(),Ui(17,`mat-action-row`)(18,`button`,9),cm(`click`,function(){return t.openShelf()}),eb(19,`Open`),Fl()()()),e&2&&(_D(4),Xg(`matBadge`,t.shelfCardInfo.value()?.totalNumberOfDocs),_D(),aC(t.shelfImageUrl()?5:6),_D(2),$l(` `,t.shelfCardInfo.value()?.title,` `),_D(3),$l(` `,t.shelfCardInfo.value()?.description,` `),_D(),Xg(`routerLink`,db(6,Nn,t.shelfCardInfo.value()?.ownerId)),_D(),aC(t.ownerAvatarUrl()?12:13),_D(3),dC(t.docIds.value()?.docIds))},dependencies:[be,bn,Cn,p$1,_n,gM,aS,at,vn,LN,T,me,au],styles:[`[_nghost-%COMP%]{width:100%}img[_ngcontent-%COMP%]{border-radius:50%;overflow:hidden;width:40px;height:40px;object-fit:contain}mat-expansion-panel[_ngcontent-%COMP%]{padding:0;border:1px solid var(--%NS%mat-sys-outline-variant);overflow:visible}mat-expansion-panel[_ngcontent-%COMP%]   .listOfDocs[_ngcontent-%COMP%]{display:flex;justify-content:start}mat-expansion-panel[_ngcontent-%COMP%]   .listOfDocs[_ngcontent-%COMP%]   app-document-mini-card[_ngcontent-%COMP%]{margin:8px}mat-expansion-panel-header[_ngcontent-%COMP%]{padding:8px 0 8px 4px}mat-panel-title[_ngcontent-%COMP%]{width:fit-content;text-wrap:nowrap}mat-panel-description[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}mat-action-row[_ngcontent-%COMP%]{padding:8px;border-top:none}.icon-box[_ngcontent-%COMP%]{width:40px;height:40px;float:left;margin:0 8px}.icon-box[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:40px;height:40px;font-size:32px;text-align:center;position:relative;top:14px}`]})};function Un(n,r){if(n&1){let e=vC();Ui(0,`button`,6),cm(`click`,function(){kd(e);let c=DC();return Ld(c.openNewShelfForm())}),Ui(1,`mat-icon`),eb(2,`add_box`),Fl(),eb(3,` Create New Shelf `),Fl()}}function Hn(n,r){if(n&1&&em(0,`app-shelf-card`,5),n&2){let e=r.$implicit;Xg(`shelfId`,e)}}var he=class n{shelfIds=Qj.required();isMine=Qj(!1);parentLibId=Qj();reload=zj();dialog=v(Bt);shelfService=v(o);identityService=v(sf);sidenavOpen=Dt(!0);displayWaitSpinner=Dt(!1);constructor(){}toggleSidenavOpen(){this.sidenavOpen.update(r=>!r)}openNewShelfForm(){!this.isMine()||!this.parentLibId()||(this.identityService.getAntiForgeryToken.reload(),this.dialog.open(J).afterClosed().subscribe(r=>{r&&(this.displayWaitSpinner.set(!0),this.shelfService.submitNewShelf({newShelfModel:r,parentLibId:this.parentLibId()}).subscribe({next:e=>{e&&e.success&&(this.reload.emit(void 0),this.displayWaitSpinner.set(!1))},error:e=>{throw this.displayWaitSpinner.set(!1),this.dialog.open(A,{data:{description:[`Something went wrong during submitting the new shelf!`,`Please try later.`],title:`Submit Error`,status:`warning`}}),e}}))}))}static ɵfac=function(e){return new(e||n)};static ɵcmp=fw({type:n,selectors:[[`app-shelf-list`]],inputs:{shelfIds:[1,`shelfIds`],isMine:[1,`isMine`],parentLibId:[1,`parentLibId`]},outputs:{reload:`reload`},decls:11,vars:4,consts:[[`id`,``,`mode`,`side`,`position`,`start`,2,`position`,`absolute`,3,`opened`],[`matButton`,``],[2,`float`,`inline-start`],[`matMiniFab`,``,3,`click`,`matTooltip`],[1,`list`],[3,`shelfId`],[`matButton`,``,3,`click`]],template:function(e,t){e&1&&(Ui(0,`mat-sidenav-container`)(1,`mat-sidenav`,0),iC(2,Un,4,0,`button`,1),Fl(),Ui(3,`mat-sidenav-content`)(4,`div`,2)(5,`button`,3),cm(`click`,function(){return t.toggleSidenavOpen()}),Ui(6,`mat-icon`),eb(7),Fl()()(),Ui(8,`div`,4),uC(9,Hn,1,1,`app-shelf-card`,5,lC),Fl()()()),e&2&&(_D(),Xg(`opened`,t.sidenavOpen()),_D(),aC(t.isMine()?2:-1),_D(3),Xg(`matTooltip`,t.sidenavOpen()?`Close panel`:`Open panel`),_D(2),Sm(t.sidenavOpen()?`left_panel_close`:`left_panel_open`),_D(2),dC(t.shelfIds()))},dependencies:[Ze,be$1,LN,gM,fe,BN,at,ge],styles:[`mat-sidenav-container[_ngcontent-%COMP%]{position:relative}mat-sidenav[_ngcontent-%COMP%]{width:340px;border-right:1px solid var(--%NS%mat-sys-outline-variant);border-radius:0;padding-right:10px;padding-top:10px}mat-sidenav-content[_ngcontent-%COMP%]{padding:8px}.list[_ngcontent-%COMP%]{display:flex;flex-direction:row;justify-content:space-evenly;flex-wrap:wrap;width:100%;padding:8px 0}app-shelf-card[_ngcontent-%COMP%]{margin:8px}`]})};var Rn=()=>[];var Fn=n=>[`/Library/Setting`,n];function zn(n,r){if(n&1&&em(0,`img`,3),n&2){let e=DC();Xg(`ngSrc`,e.libImageUrl())}}function jn(n,r){n&1&&(Ui(0,`mat-icon`,4),eb(1,`shelves`),Fl())}function Vn(n,r){if(n&1&&(Ui(0,`a`,9)(1,`mat-icon`),eb(2,`edit_note`),Fl(),eb(3,` Edit Library `),Fl()),n&2){let e=DC();Xg(`routerLink`,db(1,Fn,e.libId()))}}var Mn=class n{activatedRoute=v(wt);identityService=v(sf);libService=v(p);shelfService=v(o);params=C(this.activatedRoute.paramMap);libId=at$2(()=>this.params()?.get(`libId`));libCardInfo=Xa(()=>this.libId()?this.libService.GetLibraryCardInfo_Url+this.libId():void 0);libImageUrl=at$2(()=>this.libService.getLibraryImage(this.libCardInfo.value()));isMine=at$2(()=>this.identityService.isAuthenticated()&&!!this.libCardInfo.value()&&this.libCardInfo.value().ownerId===this.identityService.myIdentityInfo.value()?.id);ownerUsernameResource=Xa(()=>{let r=this.libCardInfo.value();return this.isMine()&&r?this.identityService.GetUsername_Url+r.ownerId:void 0});ownerUsername=at$2(()=>this.isMine()?this.identityService.myIdentityInfo.value()?.userName:this.ownerUsernameResource.value()?.username);shelfIds=Xa(()=>this.libId()?this.shelfService.GetShelfIdsOfLib_Url+this.libId():void 0);constructor(){}static ɵfac=function(e){return new(e||n)};static ɵcmp=fw({type:n,selectors:[[`app-library-page`]],decls:18,vars:9,consts:[[`appearance`,`outlined`],[`iconName`,`shelves`,`tagName`,`Library`],[2,`float`,`inline-start`,`position`,`relative`],[`priority`,``,`width`,`100`,`height`,`100`,`alt`,`user image`,`id`,`header-img`,3,`ngSrc`],[2,`font-size`,`100px`,`width`,`100px`,`height`,`100px`],[2,`margin`,`0`],[1,`clearfix`],[2,`text-wrap`,`wrap`],[`align`,`end`],[`matButton`,``,3,`routerLink`],[3,`reload`,`shelfIds`,`isMine`,`parentLibId`]],template:function(e,t){e&1&&(Ui(0,`mat-card`,0),em(1,`app-card-tag`,1),Ui(2,`mat-card-header`)(3,`div`,2),iC(4,zn,1,1,`img`,3)(5,jn,2,0,`mat-icon`,4),Fl(),Ui(6,`div`,2)(7,`mat-card-title`)(8,`p`,5),eb(9),Fl()(),Ui(10,`mat-card-subtitle`),eb(11),Fl()()(),Ui(12,`mat-card-content`,6)(13,`pre`,7),eb(14),Fl()(),Ui(15,`mat-card-actions`,8),iC(16,Vn,4,3,`a`,9),Fl()(),Ui(17,`app-shelf-list`,10),cm(`reload`,function(){return t.shelfIds.reload()}),Fl()),e&2&&(_D(4),aC(t.libImageUrl()?4:5),_D(5),$l(` `,t.libCardInfo.value()?.title,` `),_D(2),$l(` `,t.ownerUsername(),` `),_D(3),Sm(t.libCardInfo.value()?.description),_D(2),aC(t.isMine()?16:-1),_D(),Xg(`shelfIds`,t.shelfIds.value()?.shelfIds??ub(8,Rn))(`isMine`,t.isMine())(`parentLibId`,t.libId()))},dependencies:[le,ue,gM,de,me$1,ce,ge$1,au,LN,aS,p$1,he],styles:[`mat-card[_ngcontent-%COMP%]{width:50vw;min-width:370px;margin:16px auto;display:block}img#header-img[_ngcontent-%COMP%]{width:100px;height:100px;object-fit:cover;border-radius:50%;overflow:hidden}mat-card-title[_ngcontent-%COMP%]{margin:16px}mat-card-subtitle[_ngcontent-%COMP%]{margin:0 16px;letter-spacing:1px}`]})};export{Mn as LibraryPage};