gdjs._49Code = {};
gdjs._49Code.localVariables = [];
gdjs._49Code.idToCallbackMap = new Map();
gdjs._49Code.GDNewTiledSpriteObjects1= [];
gdjs._49Code.GDNewTiledSpriteObjects2= [];
gdjs._49Code.GDNewSprite2Objects1= [];
gdjs._49Code.GDNewSprite2Objects2= [];
gdjs._49Code.GDNewSprite3Objects1= [];
gdjs._49Code.GDNewSprite3Objects2= [];
gdjs._49Code.GDNewSprite5Objects1= [];
gdjs._49Code.GDNewSprite5Objects2= [];
gdjs._49Code.GDNewTextObjects1= [];
gdjs._49Code.GDNewTextObjects2= [];
gdjs._49Code.GDNewSpriteObjects1= [];
gdjs._49Code.GDNewSpriteObjects2= [];
gdjs._49Code.GDNewSprite4Objects1= [];
gdjs._49Code.GDNewSprite4Objects2= [];


gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._49Code.GDNewSpriteObjects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs._49Code.GDNewSprite4Objects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._49Code.GDNewSpriteObjects1});
gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs._49Code.GDNewSprite5Objects1});
gdjs._49Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._49Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects, gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10766436);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._49Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._49Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSpriteObjects1Objects, gdjs._49Code.mapOfGDgdjs_9546_959549Code_9546GDNewSprite5Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "설명", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._49Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._49Code.GDNewTiledSpriteObjects1.length = 0;
gdjs._49Code.GDNewTiledSpriteObjects2.length = 0;
gdjs._49Code.GDNewSprite2Objects1.length = 0;
gdjs._49Code.GDNewSprite2Objects2.length = 0;
gdjs._49Code.GDNewSprite3Objects1.length = 0;
gdjs._49Code.GDNewSprite3Objects2.length = 0;
gdjs._49Code.GDNewSprite5Objects1.length = 0;
gdjs._49Code.GDNewSprite5Objects2.length = 0;
gdjs._49Code.GDNewTextObjects1.length = 0;
gdjs._49Code.GDNewTextObjects2.length = 0;
gdjs._49Code.GDNewSpriteObjects1.length = 0;
gdjs._49Code.GDNewSpriteObjects2.length = 0;
gdjs._49Code.GDNewSprite4Objects1.length = 0;
gdjs._49Code.GDNewSprite4Objects2.length = 0;

gdjs._49Code.eventsList0(runtimeScene);
gdjs._49Code.GDNewTiledSpriteObjects1.length = 0;
gdjs._49Code.GDNewTiledSpriteObjects2.length = 0;
gdjs._49Code.GDNewSprite2Objects1.length = 0;
gdjs._49Code.GDNewSprite2Objects2.length = 0;
gdjs._49Code.GDNewSprite3Objects1.length = 0;
gdjs._49Code.GDNewSprite3Objects2.length = 0;
gdjs._49Code.GDNewSprite5Objects1.length = 0;
gdjs._49Code.GDNewSprite5Objects2.length = 0;
gdjs._49Code.GDNewTextObjects1.length = 0;
gdjs._49Code.GDNewTextObjects2.length = 0;
gdjs._49Code.GDNewSpriteObjects1.length = 0;
gdjs._49Code.GDNewSpriteObjects2.length = 0;
gdjs._49Code.GDNewSprite4Objects1.length = 0;
gdjs._49Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['_49Code'] = gdjs._49Code;
