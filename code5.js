gdjs.ART3Code = {};
gdjs.ART3Code.localVariables = [];
gdjs.ART3Code.idToCallbackMap = new Map();
gdjs.ART3Code.GDNewTiledSpriteObjects1= [];
gdjs.ART3Code.GDNewTiledSpriteObjects2= [];
gdjs.ART3Code.GDNewSprite2Objects1= [];
gdjs.ART3Code.GDNewSprite2Objects2= [];
gdjs.ART3Code.GDNewSpriteObjects1= [];
gdjs.ART3Code.GDNewSpriteObjects2= [];
gdjs.ART3Code.GDNewSprite4Objects1= [];
gdjs.ART3Code.GDNewSprite4Objects2= [];


gdjs.ART3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2", false);
}
}

}


};

gdjs.ART3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ART3Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.ART3Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.ART3Code.GDNewSprite2Objects1.length = 0;
gdjs.ART3Code.GDNewSprite2Objects2.length = 0;
gdjs.ART3Code.GDNewSpriteObjects1.length = 0;
gdjs.ART3Code.GDNewSpriteObjects2.length = 0;
gdjs.ART3Code.GDNewSprite4Objects1.length = 0;
gdjs.ART3Code.GDNewSprite4Objects2.length = 0;

gdjs.ART3Code.eventsList0(runtimeScene);
gdjs.ART3Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.ART3Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.ART3Code.GDNewSprite2Objects1.length = 0;
gdjs.ART3Code.GDNewSprite2Objects2.length = 0;
gdjs.ART3Code.GDNewSpriteObjects1.length = 0;
gdjs.ART3Code.GDNewSpriteObjects2.length = 0;
gdjs.ART3Code.GDNewSprite4Objects1.length = 0;
gdjs.ART3Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['ART3Code'] = gdjs.ART3Code;
