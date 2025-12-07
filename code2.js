gdjs._51Code = {};
gdjs._51Code.localVariables = [];
gdjs._51Code.idToCallbackMap = new Map();
gdjs._51Code.GDNewTileMapObjects1= [];
gdjs._51Code.GDNewTileMapObjects2= [];
gdjs._51Code.GDNewSprite2Objects1= [];
gdjs._51Code.GDNewSprite2Objects2= [];
gdjs._51Code.GD_9550529_95510881Objects1= [];
gdjs._51Code.GD_9550529_95510881Objects2= [];
gdjs._51Code.GD_9550529_95510882Objects1= [];
gdjs._51Code.GD_9550529_95510882Objects2= [];
gdjs._51Code.GD_9550529_95510883Objects1= [];
gdjs._51Code.GD_9550529_95510883Objects2= [];
gdjs._51Code.GDNewSpriteObjects1= [];
gdjs._51Code.GDNewSpriteObjects2= [];
gdjs._51Code.GDNewSprite4Objects1= [];
gdjs._51Code.GDNewSprite4Objects2= [];


gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._51Code.GDNewSpriteObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959550529_959595510881Objects1Objects = Hashtable.newFrom({"액자1": gdjs._51Code.GD_9550529_95510881Objects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._51Code.GDNewSpriteObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959550529_959595510882Objects1Objects = Hashtable.newFrom({"액자2": gdjs._51Code.GD_9550529_95510882Objects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._51Code.GDNewSpriteObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959550529_959595510883Objects1Objects = Hashtable.newFrom({"액자3": gdjs._51Code.GD_9550529_95510883Objects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._51Code.GDNewSpriteObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs._51Code.GDNewSprite4Objects1});
gdjs._51Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._51Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("액자1"), gdjs._51Code.GD_9550529_95510881Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959550529_959595510881Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2 ART1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._51Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("액자2"), gdjs._51Code.GD_9550529_95510882Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959550529_959595510882Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2ART2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._51Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("액자3"), gdjs._51Code.GD_9550529_95510883Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959550529_959595510883Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2ART3", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._51Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._51Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSpriteObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "4", false);
}
}

}


};

gdjs._51Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51Code.GDNewTileMapObjects1.length = 0;
gdjs._51Code.GDNewTileMapObjects2.length = 0;
gdjs._51Code.GDNewSprite2Objects1.length = 0;
gdjs._51Code.GDNewSprite2Objects2.length = 0;
gdjs._51Code.GD_9550529_95510881Objects1.length = 0;
gdjs._51Code.GD_9550529_95510881Objects2.length = 0;
gdjs._51Code.GD_9550529_95510882Objects1.length = 0;
gdjs._51Code.GD_9550529_95510882Objects2.length = 0;
gdjs._51Code.GD_9550529_95510883Objects1.length = 0;
gdjs._51Code.GD_9550529_95510883Objects2.length = 0;
gdjs._51Code.GDNewSpriteObjects1.length = 0;
gdjs._51Code.GDNewSpriteObjects2.length = 0;
gdjs._51Code.GDNewSprite4Objects1.length = 0;
gdjs._51Code.GDNewSprite4Objects2.length = 0;

gdjs._51Code.eventsList0(runtimeScene);
gdjs._51Code.GDNewTileMapObjects1.length = 0;
gdjs._51Code.GDNewTileMapObjects2.length = 0;
gdjs._51Code.GDNewSprite2Objects1.length = 0;
gdjs._51Code.GDNewSprite2Objects2.length = 0;
gdjs._51Code.GD_9550529_95510881Objects1.length = 0;
gdjs._51Code.GD_9550529_95510881Objects2.length = 0;
gdjs._51Code.GD_9550529_95510882Objects1.length = 0;
gdjs._51Code.GD_9550529_95510882Objects2.length = 0;
gdjs._51Code.GD_9550529_95510883Objects1.length = 0;
gdjs._51Code.GD_9550529_95510883Objects2.length = 0;
gdjs._51Code.GDNewSpriteObjects1.length = 0;
gdjs._51Code.GDNewSpriteObjects2.length = 0;
gdjs._51Code.GDNewSprite4Objects1.length = 0;
gdjs._51Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['_51Code'] = gdjs._51Code;
