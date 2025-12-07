gdjs.ART2Code = {};
gdjs.ART2Code.localVariables = [];
gdjs.ART2Code.idToCallbackMap = new Map();
gdjs.ART2Code.GDNewSprite2Objects1= [];
gdjs.ART2Code.GDNewSprite2Objects2= [];
gdjs.ART2Code.GDNewSprite3Objects1= [];
gdjs.ART2Code.GDNewSprite3Objects2= [];
gdjs.ART2Code.GDNewTiledSpriteObjects1= [];
gdjs.ART2Code.GDNewTiledSpriteObjects2= [];
gdjs.ART2Code.GDNewSpriteObjects1= [];
gdjs.ART2Code.GDNewSpriteObjects2= [];
gdjs.ART2Code.GDNewSprite4Objects1= [];
gdjs.ART2Code.GDNewSprite4Objects2= [];


gdjs.ART2Code.eventsList0 = function(runtimeScene) {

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

gdjs.ART2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ART2Code.GDNewSprite2Objects1.length = 0;
gdjs.ART2Code.GDNewSprite2Objects2.length = 0;
gdjs.ART2Code.GDNewSprite3Objects1.length = 0;
gdjs.ART2Code.GDNewSprite3Objects2.length = 0;
gdjs.ART2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.ART2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.ART2Code.GDNewSpriteObjects1.length = 0;
gdjs.ART2Code.GDNewSpriteObjects2.length = 0;
gdjs.ART2Code.GDNewSprite4Objects1.length = 0;
gdjs.ART2Code.GDNewSprite4Objects2.length = 0;

gdjs.ART2Code.eventsList0(runtimeScene);
gdjs.ART2Code.GDNewSprite2Objects1.length = 0;
gdjs.ART2Code.GDNewSprite2Objects2.length = 0;
gdjs.ART2Code.GDNewSprite3Objects1.length = 0;
gdjs.ART2Code.GDNewSprite3Objects2.length = 0;
gdjs.ART2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.ART2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.ART2Code.GDNewSpriteObjects1.length = 0;
gdjs.ART2Code.GDNewSpriteObjects2.length = 0;
gdjs.ART2Code.GDNewSprite4Objects1.length = 0;
gdjs.ART2Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['ART2Code'] = gdjs.ART2Code;
