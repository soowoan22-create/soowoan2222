gdjs._50Code = {};
gdjs._50Code.localVariables = [];
gdjs._50Code.idToCallbackMap = new Map();
gdjs._50Code.GDNewPanelSpriteObjects1= [];
gdjs._50Code.GDNewPanelSpriteObjects2= [];
gdjs._50Code.GD_9550529_95510881Objects1= [];
gdjs._50Code.GD_9550529_95510881Objects2= [];
gdjs._50Code.GD_9550529_9551088_95952Objects1= [];
gdjs._50Code.GD_9550529_9551088_95952Objects2= [];
gdjs._50Code.GD_9550529_95510883Objects1= [];
gdjs._50Code.GD_9550529_95510883Objects2= [];
gdjs._50Code.GDNewSpriteObjects1= [];
gdjs._50Code.GDNewSpriteObjects2= [];
gdjs._50Code.GDNewSprite4Objects1= [];
gdjs._50Code.GDNewSprite4Objects2= [];


gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._50Code.GDNewSpriteObjects1});
gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GD_95959550529_959595510881Objects1Objects = Hashtable.newFrom({"액자1": gdjs._50Code.GD_9550529_95510881Objects1});
gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._50Code.GDNewSpriteObjects1});
gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GD_95959550529_95959551088_959595952Objects1Objects = Hashtable.newFrom({"액자_2": gdjs._50Code.GD_9550529_9551088_95952Objects1});
gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._50Code.GDNewSpriteObjects1});
gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GD_95959550529_959595510883Objects1Objects = Hashtable.newFrom({"액자3": gdjs._50Code.GD_9550529_95510883Objects1});
gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._50Code.GDNewSpriteObjects1});
gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs._50Code.GDNewSprite4Objects1});
gdjs._50Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._50Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("액자1"), gdjs._50Code.GD_9550529_95510881Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects, gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GD_95959550529_959595510881Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "ART1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._50Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("액자_2"), gdjs._50Code.GD_9550529_9551088_95952Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects, gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GD_95959550529_95959551088_959595952Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "ART2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._50Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("액자3"), gdjs._50Code.GD_9550529_95510883Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects, gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GD_95959550529_959595510883Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "ART3", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._50Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._50Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSpriteObjects1Objects, gdjs._50Code.mapOfGDgdjs_9546_959550Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "3", false);
}
}

}


};

gdjs._50Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._50Code.GDNewPanelSpriteObjects1.length = 0;
gdjs._50Code.GDNewPanelSpriteObjects2.length = 0;
gdjs._50Code.GD_9550529_95510881Objects1.length = 0;
gdjs._50Code.GD_9550529_95510881Objects2.length = 0;
gdjs._50Code.GD_9550529_9551088_95952Objects1.length = 0;
gdjs._50Code.GD_9550529_9551088_95952Objects2.length = 0;
gdjs._50Code.GD_9550529_95510883Objects1.length = 0;
gdjs._50Code.GD_9550529_95510883Objects2.length = 0;
gdjs._50Code.GDNewSpriteObjects1.length = 0;
gdjs._50Code.GDNewSpriteObjects2.length = 0;
gdjs._50Code.GDNewSprite4Objects1.length = 0;
gdjs._50Code.GDNewSprite4Objects2.length = 0;

gdjs._50Code.eventsList0(runtimeScene);
gdjs._50Code.GDNewPanelSpriteObjects1.length = 0;
gdjs._50Code.GDNewPanelSpriteObjects2.length = 0;
gdjs._50Code.GD_9550529_95510881Objects1.length = 0;
gdjs._50Code.GD_9550529_95510881Objects2.length = 0;
gdjs._50Code.GD_9550529_9551088_95952Objects1.length = 0;
gdjs._50Code.GD_9550529_9551088_95952Objects2.length = 0;
gdjs._50Code.GD_9550529_95510883Objects1.length = 0;
gdjs._50Code.GD_9550529_95510883Objects2.length = 0;
gdjs._50Code.GDNewSpriteObjects1.length = 0;
gdjs._50Code.GDNewSpriteObjects2.length = 0;
gdjs._50Code.GDNewSprite4Objects1.length = 0;
gdjs._50Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['_50Code'] = gdjs._50Code;
