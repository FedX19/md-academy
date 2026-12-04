import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const source=(p)=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Academy pages use the transparent logo; the boxed app icon is only for home screen and tab",async()=>{
 for(const path of ["components/brand/entrance-screen.tsx","components/brand/auth-transition-screen.tsx","components/school-client.tsx","components/admin/admin-studio.tsx"]){
  const ui=await source(path);
  assert.match(ui,/src="\/brand\/md-academy-logo\.svg"/,path);
  assert.doesNotMatch(ui,/src="\/brand\/md-academy-app-icon\.svg"/,path);
  assert.doesNotMatch(ui,/src="\/brand\/md-academy\.svg"/,path);
 }
 const logo=await source("public/brand/md-academy-logo.svg");
 assert.doesNotMatch(logo,/<rect/,"in-page logo must have no background box or frame");
 assert.match(logo,/id="md-mark"/);
 const classroom=await source("components/school-client.tsx"),admin=await source("components/admin/admin-studio.tsx");
 // One logo per screen: no second small logo in the desktop top bar.
 assert.doesNotMatch(classroom,/academy-desktop-header-icon/);
 assert.match(classroom,/academy-mobile-brand/);
 assert.doesNotMatch(admin,/academy-studio-header-icon/);
 assert.match(admin,/studio-mobile-brand/);
 assert.match(admin,/Opening Academy Admin Studio/);
});
