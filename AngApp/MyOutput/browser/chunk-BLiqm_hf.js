import{t as o}from"./chunk-gea57QZE.js";import{t as a}from"./chunk-BlaNYzlm.js";import{r as p}from"./chunk-BnZjoYaQ.js";import{t as p$1}from"./chunk-CRKWojJP.js";import{t as J}from"./chunk-Dk1FJS7_.js";import{t as C}from"./chunk-CBukBt8L.js";import{n as be$1,r as fe,t as Ze}from"./chunk-bzyDXxHQ.js";import{t as T}from"./chunk-XleI9-nh.js";import{t as A}from"./chunk-ByUAszYl.js";import{t as p$2}from"./chunk-CUOEM3YB.js";import{g as at,i as p$3,n as G,r as ce,t as Fn$1}from"./main-D2BQXXGK.js";import{a as de,h as ue,i as ce$1,l as le,o as ge$1,t as Bt,u as me$1}from"./chunk-CLCiV3Gs.js";import{$ as Uc,B as PS,I as Nr,Jt as rb,L as Nt,R as OS,S as Io,_t as dC,ft as _r,in as ww,lt as Yc,mt as bn$1,st as Xe,x as Ie}from"./chunk-MkDLQaw_.js";import{Ar as tI,B as Ke,Bn as lH,F as JC,Gn as lt,Gr as wm,Gt as _t,Hn as lm,Ir as ty,Jt as aT,Kr as wt,Kt as aC,L as Jl,Lr as uC,M as In,Nt as XV,On as jc,Pn as jy,Pr as tf,Pt as Xl,Qn as nf,Qt as bm,R as Jw,Rn as kv,S as Gb,St as Ve,T as HC,V as Ki,Vt as Zr,Wn as lr,Wt as _m,Zr as y,an as dm,at as QC,b as Fm,cn as eC,dn as ee,ei as zb,gt as U,hr as qm,i as $r,kt as Wm,ln as eH,m as Cm,mn as fC,mr as qe,n as $b,ni as zv,or as ou,pn as eu,pr as qb,qn as mf,qr as x,qt as aH,ri as zw,tt as Pm,u as Bb,ur as pC,ut as Rm,yn as gs,z as KC,zn as lC,zr as uH}from"./chunk-C95jqhX7.js";var mn=new x(`CdkAccordion`);var gn=(()=>{class n{accordion=y(mn,{optional:!0,skipSelf:!0});_changeDetectorRef=y(aH);_expansionDispatcher=y(p);_openCloseAllSubscription=U.EMPTY;closed=new Ke;opened=new Ke;destroyed=new Ke;expandedChange=new Ke;id=y(Xe).getId(`cdk-accordion-child-`);get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let t=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,t)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=_t(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,t)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===t&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static ɵfac=function(t){return new(t||n)};static ɵdir=Jw({type:n,selectors:[[`cdk-accordion-item`],[``,`cdkAccordionItem`,``]],inputs:{expanded:[2,`expanded`,`expanded`,lH],disabled:[2,`disabled`,`disabled`,lH]},outputs:{closed:`closed`,opened:`opened`,destroyed:`destroyed`,expandedChange:`expandedChange`},exportAs:[`cdkAccordionItem`],features:[QC([{provide:mn,useValue:void 0}])]})}return n})();var hn=new x(`MAT_ACCORDION`);var un=new x(`MAT_EXPANSION_PANEL`);var Pn=(()=>{class n{_template=y($r);_expansionPanel=y(un,{optional:!0});static ɵfac=function(t){return new(t||n)};static ɵdir=Jw({type:n,selectors:[[`ng-template`,`matExpansionPanelContent`,``]]})}return n})();var fn=new x(`MAT_EXPANSION_PANEL_DEFAULT_OPTIONS`);var be=(()=>{class n extends gn{_viewContainerRef=y(gs);_animationsDisabled=Nt();_document=y(wt);_ngZone=y(Ve);_elementRef=y(Zr);_renderer=y(jc);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new Ke;afterCollapse=new Ke;_inputChanges=new ee;accordion=y(hn,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=y(Xe).getId(`mat-expansion-panel-header-`);constructor(){super();let e=y(fn,{optional:!0});this._expansionDispatcher=y(p),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?`expanded`:`collapsed`}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(zv(null),lr(()=>this.expanded&&!this._portal),In(1)).subscribe(()=>{this._portal=new bn$1(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,t=this._body.nativeElement;return e===t||t.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:t})=>{e===this._bodyWrapper?.nativeElement&&t===`grid-template-rows`&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this._transitionEndListener),e.classList.add(`mat-expansion-panel-animations-enabled`)},200)})}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`body`],t=[`bodyWrapper`],m=[[[`mat-expansion-panel-header`]],`*`,[[`mat-action-row`]]],u=[`mat-expansion-panel-header`,`*`,`mat-action-row`];function c(l,h){}return zw({type:n,selectors:[[`mat-expansion-panel`]],contentQueries:function(h,g,D){if(h&1&&Pm(D,Pn,5),h&2){let Ce;fC(Ce=pC())&&(g._lazyContent=Ce.first)}},viewQuery:function(h,g){if(h&1&&Fm(e,5)(t,5),h&2){let D;fC(D=pC())&&(g._body=D.first),fC(D=pC())&&(g._bodyWrapper=D.first)}},hostAttrs:[1,`mat-expansion-panel`],hostVars:4,hostBindings:function(h,g){h&2&&qm(`mat-expanded`,g.expanded)(`mat-expansion-panel-spacing`,g._hasSpacing())},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,lH],togglePosition:`togglePosition`},outputs:{afterExpand:`afterExpand`,afterCollapse:`afterCollapse`},exportAs:[`matExpansionPanel`],features:[QC([{provide:hn,useValue:void 0},{provide:un,useExisting:n}]),lm,tI],ngContentSelectors:u,decls:9,vars:4,consts:[[`bodyWrapper`,``],[`body`,``],[1,`mat-expansion-panel-content-wrapper`],[`role`,`region`,1,`mat-expansion-panel-content`,3,`id`],[1,`mat-expansion-panel-body`],[3,`cdkPortalOutlet`]],template:function(h,g){h&1&&(lC(m),uC(0),Ki(1,`div`,2,0)(3,`div`,3,1)(5,`div`,4),uC(6,1),dm(7,c,0,0,`ng-template`,5),Jl(),uC(8,2),Jl()()),h&2&&(aT(),wm(`inert`,g.expanded?null:``),aT(2),bm(`id`,g.id),wm(`aria-labelledby`,g._headerId),aT(4),bm(`cdkPortalOutlet`,g._portal))},dependencies:[ww],styles:[`.mat-expansion-panel {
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
`],encapsulation:2})})()}return n})();var xn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=Jw({type:n,selectors:[[`mat-action-row`]],hostAttrs:[1,`mat-action-row`]})}return n})();var yn=(()=>{class n{panel=y(be,{host:!0});_element=y(Zr);_focusMonitor=y(_r);_changeDetectorRef=y(aH);_parentChangeSubscription=U.EMPTY;constructor(){y(Ie).load(Uc);let e=this.panel,t=y(fn,{optional:!0}),m=y(new jy(`tabindex`),{optional:!0}),u=e.accordion?e.accordion._stateChanges.pipe(lr(c=>!!(c.hideToggle||c.togglePosition))):qe;this.tabIndex=parseInt(m||``)||0,this._parentChangeSubscription=kv(e.opened,e.closed,u,e._inputChanges.pipe(lr(c=>!!(c.hideToggle||c.disabled||c.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(lr(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,`program`)),t&&(this.expandedHeight=t.expandedHeight,this.collapsedHeight=t.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Nr(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,t){e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[[[`mat-panel-title`]],[[`mat-panel-description`]],`*`],t=[`mat-panel-title`,`mat-panel-description`,`*`];function m(u,c){u&1&&(Xl(0,`span`,1),mf(),Xl(1,`svg`,2),_m(2,`path`,3),eu()())}return zw({type:n,selectors:[[`mat-expansion-panel-header`]],hostAttrs:[`role`,`button`,1,`mat-expansion-panel-header`,`mat-focus-indicator`],hostVars:13,hostBindings:function(c,l){c&1&&Rm(`click`,function(){return l._toggle()})(`keydown`,function(g){return l._keydown(g)}),c&2&&(wm(`id`,l.panel._headerId)(`tabindex`,l.disabled?-1:l.tabIndex)(`aria-controls`,l._getPanelId())(`aria-expanded`,l._isExpanded())(`aria-disabled`,l.panel.disabled),Wm(`height`,l._getHeaderHeight()),qm(`mat-expanded`,l._isExpanded())(`mat-expansion-toggle-indicator-after`,l._getTogglePosition()===`after`)(`mat-expansion-toggle-indicator-before`,l._getTogglePosition()===`before`))},inputs:{expandedHeight:`expandedHeight`,collapsedHeight:`collapsedHeight`,tabIndex:[2,`tabIndex`,`tabIndex`,u=>u==null?0:uH(u)]},ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-content`],[1,`mat-expansion-indicator`],[`xmlns`,`http://www.w3.org/2000/svg`,`viewBox`,`0 -960 960 960`,`aria-hidden`,`true`,`focusable`,`false`],[`d`,`M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z`]],template:function(c,l){c&1&&(lC(e),Xl(0,`span`,0),uC(1),uC(2,1),uC(3,2),eu(),Bb(4,m,3,0,`span`,1)),c&2&&(qm(`mat-content-hide-toggle`,!l._showToggle()),aT(4),$b(l._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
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
`],encapsulation:2})})()}return n})();var vn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=Jw({type:n,selectors:[[`mat-panel-description`]],hostAttrs:[1,`mat-expansion-panel-header-description`]})}return n})();var bn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=Jw({type:n,selectors:[[`mat-panel-title`]],hostAttrs:[1,`mat-expansion-panel-header-title`]})}return n})();function En(n,r){if(n&1&&Cm(0,`img`,3,0),n&2){let e=aC();bm(`ngSrc`,e.docImageUrl())}}var me=class n{docId=eH.required();docService=y(a);docCardInfo=Io(()=>this.docService.GetDocCardInfo_Url+this.docId());docImageUrl=lt(()=>this.docService.getDocumentImage(this.docCardInfo.value()));appearance=_t(`outlined`);constructor(){}raiseCard(){this.appearance.set(`raised`)}outlineCard(){this.appearance.set(`outlined`)}static ɵfac=function(e){return new(e||n)};static ɵcmp=zw({type:n,selectors:[[`app-document-mini-card`]],inputs:{docId:[1,`docId`]},decls:8,vars:6,consts:[[`mainImg`,``],[3,`mouseenter`,`mouseleave`,`appearance`],[2,`padding`,`4px`],[`mat-card-image`,``,`width`,`100`,`height`,`100`,`alt`,`document image`,3,`ngSrc`]],template:function(e,t){e&1&&(Ki(0,`mat-card`,1),Rm(`mouseenter`,function(){return t.raiseCard()})(`mouseleave`,function(){return t.outlineCard()}),Ki(1,`mat-card-header`,2)(2,`mat-card-title`),HC(3),Jl()(),Ki(4,`mat-card-content`),Bb(5,En,2,1,`img`,3),Ki(6,`p`),HC(7),Jl()()()),e&2&&(bm(`appearance`,t.appearance()),aT(3),ou(` `,t.docCardInfo.value()?.title,` `),aT(2),$b(t.docImageUrl()?5:-1),aT(),qm(`display`,!t.docImageUrl()),aT(),ou(` `,t.docCardInfo.value()?.description,` `))},dependencies:[le,ue,rb,de,ce$1],styles:[`mat-card[_ngcontent-%COMP%]{width:100px;height:200px;transition:all .15s;position:relative}mat-card[_ngcontent-%COMP%]:hover{border:1px solid var(--%NS%mat-sys-outline-variant);width:150px}mat-card-title[_ngcontent-%COMP%]{font-size:14px;line-height:16px;text-align:center;font-weight:500}mat-card[_ngcontent-%COMP%]:hover   mat-card-title[_ngcontent-%COMP%]{text-align:center;font-weight:700}mat-card-content[_ngcontent-%COMP%]{height:200px;overflow:auto;padding:0;flex:1 1 auto}mat-card-content[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100px;object-fit:contain;transition:all .15s}mat-card[_ngcontent-%COMP%]:hover   mat-card-content[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{height:150px}mat-card-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{display:none;padding:0 4px;font-size:12px;line-height:14px;margin:0}mat-card[_ngcontent-%COMP%]:hover   mat-card-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], mat-card-content[_ngcontent-%COMP%]   p.display[_ngcontent-%COMP%]{display:block}`]})};var Nn=n=>[`/UserAccount/Profile`,n];function Dn(n,r){if(n&1&&Cm(0,`img`,3),n&2){let e=aC();bm(`ngSrc`,e.shelfImageUrl())}}function An(n,r){n&1&&(Ki(0,`mat-icon`),HC(1,`newsstand`),Jl())}function On(n,r){if(n&1&&Cm(0,`img`,5),n&2){let e=aC();bm(`ngSrc`,e.ownerAvatarUrl())(`matTooltip`,e.ownerUsername())}}function kn(n,r){if(n&1&&(Ki(0,`mat-icon`,6),HC(1,`account_circle`),Jl()),n&2){let e=aC();bm(`matTooltip`,e.ownerUsername())}}function Tn(n,r){if(n&1){let e=eC();Ki(0,`app-document-mini-card`,10),Rm(`click`,function(){let m=tf(e).$implicit,u=aC();return nf(u.router.navigate([`/Document`,m]))}),Jl()}if(n&2){let e=r.$implicit;bm(`docId`,e)}}var ge=class n{shelfId=eH.required();shelfService=y(o);profileService=y(p$3);identityService=y(Yc);router=y(ce);docService=y(a);shelfCardInfo=Io(()=>this.shelfService.GetShelfCardInfo_Url+this.shelfId());shelfImageUrl=lt(()=>this.shelfService.getShelfImage(this.shelfCardInfo.value()));isMine=lt(()=>this.identityService.isAuthenticated()&&this.shelfCardInfo.value()&&this.shelfCardInfo.value()?.ownerId===this.identityService.myIdentityInfo.value()?.id);otherOwnerUsername=Io(()=>{if(this.shelfCardInfo.value())return this.isMine()?void 0:this.identityService.GetUsername_Url+this.shelfCardInfo.value()?.ownerId});ownerUsername=lt(()=>this.shelfCardInfo.value()&&this.isMine()?this.identityService.myIdentityInfo.value()?.userName:this.otherOwnerUsername.value()?.username);otherOwnerAvatarUrl=Io(()=>{if(this.shelfCardInfo.value())return this.isMine()?void 0:this.profileService.GetProfileInfo_Url+this.shelfCardInfo.value()?.ownerId},{parse:r=>r===null?void 0:r});ownerAvatarUrl=lt(()=>this.shelfCardInfo.value()&&this.isMine()?this.profileService.getAvatarUrl(this.profileService.myProfileInfo.value()):this.profileService.getAvatarUrl(this.otherOwnerAvatarUrl.value()));docIds=Io(()=>this.docService.GetDocIdsOfShelf_Url+this.shelfId());constructor(){}openShelf(){this.router.navigate([`/Shelf`,this.shelfId()])}static ɵfac=function(e){return new(e||n)};static ɵcmp=zw({type:n,selectors:[[`app-shelf-card`]],inputs:{shelfId:[1,`shelfId`]},decls:20,vars:8,consts:[[`hideToggle`,``,`expanded`,``],[`tagName`,`Shelf`,`iconName`,`newsstand`],[`matBadgePosition`,`above`,1,`icon-box`,3,`matBadge`],[`width`,`40`,`height`,`40`,`alt`,`shelf image`,3,`ngSrc`],[3,`routerLink`],[`id`,`owner-username`,`priority`,``,`width`,`40`,`height`,`40`,`alt`,`user image`,3,`ngSrc`,`matTooltip`],[2,`font-size`,`50px`,`width`,`50px`,`height`,`50px`,3,`matTooltip`],[1,`listOfDocs`],[2,`cursor`,`pointer`,3,`docId`],[`matButton`,``,3,`click`],[2,`cursor`,`pointer`,3,`click`,`docId`]],template:function(e,t){e&1&&(Ki(0,`mat-expansion-panel`,0),Cm(1,`app-card-tag`,1),Ki(2,`mat-expansion-panel-header`)(3,`mat-panel-title`)(4,`div`,2),Bb(5,Dn,1,1,`img`,3)(6,An,2,0,`mat-icon`),Jl(),HC(7),Jl(),Ki(8,`mat-panel-description`)(9,`p`),HC(10),Jl()(),Ki(11,`a`,4),Bb(12,On,1,2,`img`,5)(13,kn,2,1,`mat-icon`,6),Jl()(),Ki(14,`div`,7),Gb(15,Tn,1,1,`app-document-mini-card`,8,qb),Jl(),Ki(17,`mat-action-row`)(18,`button`,9),Rm(`click`,function(){return t.openShelf()}),HC(19,`Open`),Jl()()()),e&2&&(aT(4),bm(`matBadge`,t.shelfCardInfo.value()?.totalNumberOfDocs),aT(),$b(t.shelfImageUrl()?5:6),aT(2),ou(` `,t.shelfCardInfo.value()?.title,` `),aT(3),ou(` `,t.shelfCardInfo.value()?.description,` `),aT(),bm(`routerLink`,JC(6,Nn,t.shelfCardInfo.value()?.ownerId)),aT(),$b(t.ownerAvatarUrl()?12:13),aT(3),zb(t.docIds.value()?.docIds))},dependencies:[be,yn,bn,p$2,vn,dC,rb,at,xn,OS,T,me,Fn$1],styles:[`[_nghost-%COMP%]{width:100%}img[_ngcontent-%COMP%]{border-radius:50%;overflow:hidden;width:40px;height:40px;object-fit:contain}mat-expansion-panel[_ngcontent-%COMP%]{padding:0;border:1px solid var(--%NS%mat-sys-outline-variant);overflow:visible}mat-expansion-panel[_ngcontent-%COMP%]   .listOfDocs[_ngcontent-%COMP%]{display:flex;justify-content:start}mat-expansion-panel[_ngcontent-%COMP%]   .listOfDocs[_ngcontent-%COMP%]   app-document-mini-card[_ngcontent-%COMP%]{margin:8px}mat-expansion-panel-header[_ngcontent-%COMP%]{padding:8px 0 8px 4px}mat-panel-title[_ngcontent-%COMP%]{width:fit-content;text-wrap:nowrap}mat-panel-description[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}mat-action-row[_ngcontent-%COMP%]{padding:8px;border-top:none}.icon-box[_ngcontent-%COMP%]{width:40px;height:40px;float:left;margin:0 8px}.icon-box[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:40px;height:40px;font-size:32px;text-align:center;position:relative;top:14px}`]})};function Ln(n,r){if(n&1){let e=eC();Ki(0,`button`,6),Rm(`click`,function(){tf(e);let m=aC();return nf(m.openNewShelfForm())}),Ki(1,`mat-icon`),HC(2,`add_box`),Jl(),HC(3,` Create New Shelf `),Jl()}}function Un(n,r){if(n&1&&Cm(0,`app-shelf-card`,5),n&2){let e=r.$implicit;bm(`shelfId`,e)}}var he=class n{shelfIds=eH.required();isMine=eH(!1);parentLibId=eH();reload=XV();dialog=y(Bt);shelfService=y(o);identityService=y(Yc);sidenavOpen=_t(!0);displayWaitSpinner=_t(!1);constructor(){}toggleSidenavOpen(){this.sidenavOpen.update(r=>!r)}openNewShelfForm(){!this.isMine()||!this.parentLibId()||(this.identityService.getAntiForgeryToken.reload(),this.dialog.open(J).afterClosed().subscribe(r=>{r&&(this.displayWaitSpinner.set(!0),this.shelfService.submitNewShelf({newShelfModel:r,parentLibId:this.parentLibId()}).subscribe({next:e=>{e&&e.success&&(this.reload.emit(void 0),this.displayWaitSpinner.set(!1))},error:e=>{throw this.displayWaitSpinner.set(!1),this.dialog.open(A,{data:{description:[`Something went wrong during submitting the new shelf!`,`Please try later.`],title:`Submit Error`,status:`warning`}}),e}}))}))}static ɵfac=function(e){return new(e||n)};static ɵcmp=zw({type:n,selectors:[[`app-shelf-list`]],inputs:{shelfIds:[1,`shelfIds`],isMine:[1,`isMine`],parentLibId:[1,`parentLibId`]},outputs:{reload:`reload`},decls:11,vars:4,consts:[[`id`,``,`mode`,`side`,`position`,`start`,2,`position`,`absolute`,3,`opened`],[`matButton`,``],[2,`float`,`inline-start`],[`matMiniFab`,``,3,`click`,`matTooltip`],[1,`list`],[3,`shelfId`],[`matButton`,``,3,`click`]],template:function(e,t){e&1&&(Ki(0,`mat-sidenav-container`)(1,`mat-sidenav`,0),Bb(2,Ln,4,0,`button`,1),Jl(),Ki(3,`mat-sidenav-content`)(4,`div`,2)(5,`button`,3),Rm(`click`,function(){return t.toggleSidenavOpen()}),Ki(6,`mat-icon`),HC(7),Jl()()(),Ki(8,`div`,4),Gb(9,Un,1,1,`app-shelf-card`,5,qb),Jl()()()),e&2&&(aT(),bm(`opened`,t.sidenavOpen()),aT(),$b(t.isMine()?2:-1),aT(3),bm(`matTooltip`,t.sidenavOpen()?`Close panel`:`Open panel`),aT(2),ty(t.sidenavOpen()?`left_panel_close`:`left_panel_open`),aT(2),zb(t.shelfIds()))},dependencies:[Ze,be$1,OS,dC,fe,PS,at,ge],styles:[`mat-sidenav-container[_ngcontent-%COMP%]{position:relative}mat-sidenav[_ngcontent-%COMP%]{width:340px;border-right:1px solid var(--%NS%mat-sys-outline-variant);border-radius:0;padding-right:10px;padding-top:10px}mat-sidenav-content[_ngcontent-%COMP%]{padding:8px}.list[_ngcontent-%COMP%]{display:flex;flex-direction:row;justify-content:space-evenly;flex-wrap:wrap;width:100%;padding:8px 0}app-shelf-card[_ngcontent-%COMP%]{margin:8px}`]})};var Hn=()=>[];var Rn=n=>[`/Library/Setting`,n];function Fn(n,r){if(n&1&&Cm(0,`img`,3),n&2){let e=aC();bm(`ngSrc`,e.libImageUrl())}}function zn(n,r){n&1&&(Ki(0,`mat-icon`,4),HC(1,`shelves`),Jl())}function jn(n,r){if(n&1&&(Ki(0,`a`,9)(1,`mat-icon`),HC(2,`edit_note`),Jl(),HC(3,` Edit Library `),Jl()),n&2){let e=aC();bm(`routerLink`,JC(1,Rn,e.libId()))}}var _n=class n{activatedRoute=y(G);identityService=y(Yc);libService=y(p$1);shelfService=y(o);params=C(this.activatedRoute.paramMap);libId=lt(()=>this.params()?.get(`libId`));libCardInfo=Io(()=>this.libId()?this.libService.GetLibraryCardInfo_Url+this.libId():void 0);libImageUrl=lt(()=>this.libService.getLibraryImage(this.libCardInfo.value()));isMine=lt(()=>this.identityService.isAuthenticated()&&!!this.libCardInfo.value()&&this.libCardInfo.value().ownerId===this.identityService.myIdentityInfo.value()?.id);ownerUsernameResource=Io(()=>{let r=this.libCardInfo.value();return this.isMine()&&r?this.identityService.GetUsername_Url+r.ownerId:void 0});ownerUsername=lt(()=>this.isMine()?this.identityService.myIdentityInfo.value()?.userName:this.ownerUsernameResource.value()?.username);shelfIds=Io(()=>this.libId()?this.shelfService.GetShelfIdsOfLib_Url+this.libId():void 0);constructor(){}static ɵfac=function(e){return new(e||n)};static ɵcmp=zw({type:n,selectors:[[`app-library-page`]],decls:18,vars:9,consts:[[`appearance`,`outlined`],[`iconName`,`shelves`,`tagName`,`Library`],[2,`float`,`inline-start`,`position`,`relative`],[`priority`,``,`width`,`100`,`height`,`100`,`alt`,`user image`,`id`,`header-img`,3,`ngSrc`],[2,`font-size`,`100px`,`width`,`100px`,`height`,`100px`],[2,`margin`,`0`],[1,`clearfix`],[2,`text-wrap`,`wrap`],[`align`,`end`],[`matButton`,``,3,`routerLink`],[3,`reload`,`shelfIds`,`isMine`,`parentLibId`]],template:function(e,t){e&1&&(Ki(0,`mat-card`,0),Cm(1,`app-card-tag`,1),Ki(2,`mat-card-header`)(3,`div`,2),Bb(4,Fn,1,1,`img`,3)(5,zn,2,0,`mat-icon`,4),Jl(),Ki(6,`div`,2)(7,`mat-card-title`)(8,`p`,5),HC(9),Jl()(),Ki(10,`mat-card-subtitle`),HC(11),Jl()()(),Ki(12,`mat-card-content`,6)(13,`pre`,7),HC(14),Jl()(),Ki(15,`mat-card-actions`,8),Bb(16,jn,4,3,`a`,9),Jl()(),Ki(17,`app-shelf-list`,10),Rm(`reload`,function(){return t.shelfIds.reload()}),Jl()),e&2&&(aT(4),$b(t.libImageUrl()?4:5),aT(5),ou(` `,t.libCardInfo.value()?.title,` `),aT(2),ou(` `,t.ownerUsername(),` `),aT(3),ty(t.libCardInfo.value()?.description),aT(2),$b(t.isMine()?16:-1),aT(),bm(`shelfIds`,t.shelfIds.value()?.shelfIds??KC(8,Hn))(`isMine`,t.isMine())(`parentLibId`,t.libId()))},dependencies:[le,ue,dC,de,me$1,ce$1,ge$1,Fn$1,OS,rb,p$2,he],styles:[`mat-card[_ngcontent-%COMP%]{width:50vw;min-width:370px;margin:16px auto;display:block}img#header-img[_ngcontent-%COMP%]{width:100px;height:100px;object-fit:cover;border-radius:50%;overflow:hidden}mat-card-title[_ngcontent-%COMP%]{margin:16px}mat-card-subtitle[_ngcontent-%COMP%]{margin:0 16px;letter-spacing:1px}`]})};export{_n as LibraryPage};