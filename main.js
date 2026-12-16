addEventListener( 'load', () => {
	preLoad();
    initialize();
    gameMain();
} );

const sceneTitle = 0;      // タイトル
const sceneGame = 1;       // ゲーム
const sceneResult = 2;     // リザルト

const scoreRankS = 50;     // スコアランクS
const scoreRankA = 40;     // スコアランクA
const scoreRankB = 30;     // スコアランクB
const scoreRankC = 20;     // スコアランクC
const scoreRankD = 10;     // スコアランクD
const blinkCountMax = 60;  // 点滅カウントMAX
const timeEnd = 20000;	   // 残り時間

const playerAnimationDown = 0;			// プレイヤーアニメーション下
const playerAnimationLeft = 1;			// プレイヤーアニメーション左
const playerAnimationRight = 2;			// プレイヤーアニメーション右
const playerAnimationUp = 3;			// プレイヤーアニメーション上

const playerAnimationSpeed = 30;		// プレイヤーアニメーション速度

const coinGold = 0;			// コイン金
const coinSilver = 1;		// コイン銀
const coinBronze = 2;		// コイン銅
const coinMax = 3; 			// コイン種類最大数
/////////////////////////////////////////////////////////
// ★☆★コインの数を増やそう！★☆★

const coinNum = 10;      	// 画面に出てくるコインの最大枚数

/////////////////////////////////////////////////////////
let bg;						// 背景
let bg1;     				// 背景1
let bg2;					// 背景2
let bg3;					// 背景3

let player; 				// プレイヤー
let playerX;				// プレイヤーX位置
let playerY;				// プレイヤーY位置
let playerWidth;			// プレイヤー横
let playerHeight;			// プレイヤー縦
let playerMotion;			// プレイヤーモーション
let playerAnim;				// プレイヤーの何番目の画像か表示するか
let playerAnimType;			// 
let playerAnimSpeed;		// プレイヤーアニメーション速度

let scene;  				// シーン
let score;					// スコア
let coinCount;				// コインカウント
let level;					// レベル
let blinkCount; 			// 点滅カウント
let time;					// 時間
let isGameOver;				// ゲームオーバー判定

let scoreRankSImage;		// スコアランクS画像
let scoreRankAImage;		// スコアランクA画像
let scoreRankBImage;		// スコアランクB画像
let scoreRankCImage;		// スコアランクC画像
let scoreRankDImage;		// スコアランクD画像
let scoreRankEImage;		// スコアランクE画像

let scoreImg;				// スコア画像

// 初期化
function initialize()
{
	// キャンバス初期化
	canvasInitialize();
	// タイトル初期化
	titleInitialize();
	// タイム初期化
	timeInitialize();
	// 番号初期化
	numberInitialize();

	// スコアランク画像初期化
	scoreRankSImage = spriteCreate('assets/img/rankS.png');
	scoreRankAImage = spriteCreate('assets/img/rankA.png');
	scoreRankBImage = spriteCreate('assets/img/rankB.png');
	scoreRankCImage = spriteCreate('assets/img/rankC.png');
	scoreRankDImage = spriteCreate('assets/img/rankD.png');
	scoreRankEImage = spriteCreate('assets/img/rankE.png');

	// スコア文字画像
	scoreImg = spriteCreate('assets/img/score.png');

	bg1 = spriteCreate('assets/bg/bg_01.jpg');
	bg2 = spriteCreate('assets/bg/bg_02.jpg');
	bg3 = spriteCreate('assets/bg/bg_03.jpg');
	bg = bg1;
	player = spriteCreate('assets/img/player-man-01.png');

	playerX = 330;		// X位置
	playerY = 1100;	// Y位置
	playerWidth = 128;
	playerHeight = 128;
	playerMotion = [[0, 1, 2, 1], [3, 4, 5, 3], [6, 7, 8, 6], [9, 10, 11, 10]];
	playerAnim = 0;
	playerAnimType = playerAnimationUp;
	playerAnimSpeed = playerAnimationSpeed;

	// コイン初期化
	coinInitialize();
	coinSpawnRate = 18;

	scene = sceneTitle
	score = 0
	coinCount = 0;
	level = 1;
	blinkCount = 0;
	isGameOver = false;
	time = timeEnd;
	// エフェクト初期化
	effectInitialize();
	// カメラ
	cameraInitialize(canvas.width / 2, canvas.height / 2);
}

// ゲームメイン
function gameMain()
{
	// PreLoad()が終わった後に実行される
	preLoaded(() =>{
	// ゲームメイン更新
	gameMainUpdate();
	// ゲームメイン描画
	gameMainRender();
	// 自分自身を呼びループさせる
	requestAnimationFrame(gameMain);
	});
}

// ゲームメイン更新
function gameMainUpdate()
{
	// エフェクト更新
	effectUpdate();
	// 設定が終了するまで更新しない
	if ( !hasFinishedSetting )return;

	// ゲーム更新
	// タイトル
	if(scene == sceneTitle)
	{
		titleUpdate();
	}
	// ゲーム
	else if(scene == sceneGame)
	{
		/////////////////////////////////////////////////////////
		// ★☆★プレイヤーキャラを動かそう！★☆★

		// プレイヤーキャラを左に動かす
		if(isKeyPress(keyLeftArrow))
		{
			playerX = playerX - 6;
		}
		// プレイヤーキャラを右に動かす
		if(isKeyPress(keyRightArrow))
		{
			playerX = playerX + 6;			
		}

		/////////////////////////////////////////////////////////

		// 画面外判定
		if(playerX < 0)
		{
			playerX = 0;
		}
		if(playerX > 598)//720-64
		{
			playerX = 598;
		}

		// ゲームオーバー
		if(isGameOver == true)
		{
			scene = sceneResult;
		}
		if(gameCurrentTime > timeEnd) // 30秒
		{
			sounds[ 'assets/sound/end.mp3' ].start();
			sounds[ 'assets/sound/main.mp3' ].stop();
			isGameOver = true;
		}
		// コイン
		coinManagerUpdate();

		spawnCoin();

		coinScore();
		
		timeUpdate();

		playerAnimation();

		bgChange();
	}
	// リザルト
	else if(scene == sceneResult)
	{
		resultUpdate();
	}

	// 操作更新
	inputUpdate();
}

// ゲームメイン描画
function gameMainRender()
{
	// キャンバスクリア
	canvasClear();

	// 背景描画
	spriteRenderPos(bg,0,0);
	// エフェクト描画
	effectRender();
	// プレイヤー描画
	spriteMatrixRender(
	player,						// 画像
	playerX,playerY,			// X位置・Y位置
	player.width / 3, player.height / 4,		// 切り取りたいサイズ
	playerWidth,playerHeight,	// 横・縦
	playerMotion[playerAnimType][playerAnim]);	// モーション・番号

	// コイン描画
    coinManagerRender();

	// スコア描画
	scoreRender(score);

    // タイトル
    if(scene == sceneTitle)
    {
        titleRender();
    }
    // ゲーム
    else if(scene == sceneGame)
    {
	
    }
    // リザルト
    else if(scene == sceneResult)
    {
        resultRender();
    }
	// 時間描画
	timeRender(0,100);
	// 操作があるまで描画
	waitManipulationRender();
}

// スコア番号
function scoreRender(s)
{
	// スコア最大上限
	if(s >= 9999) s = 9999;
	let n1 = Math.floor(s / 1) % 10;    //1桁目
	let n2 = Math.floor(s / 10) % 10;   //2桁目
	let n3 = Math.floor(s / 100) % 10;  //3桁目
	let n4 = Math.floor(s / 1000) % 10; //4桁目
	// スコアを変える場所
	spriteRenderPos(getNumber(n1),192,0);
	spriteRenderPos(getNumber(n2),128,0);
	spriteRenderPos(getNumber(n3),64,0);
	spriteRenderPos(getNumber(n4),0,0);
}

function gameEnd()
{
	isGameOver = true;
}

// コイン出現
function spawnCoin()
{
	//コイン出現タイミング調整
	++coinSpawnCount;
    if(coinSpawnCount % coinSpawnRate != 0) {
		return;
	}
    //コイン空き番号検索
	let i = 0;
	for ( ; i < coinNum; i++) {
		if (coin[i] == null) {
			break;
		}
	}
	if (i >= coinNum) {
		return;
	}
	// 種類
	let coinType = Math.floor( Math.random() * coinMax );
	// X座標
	let x = randomSet( 0, screenSizeW-128 );
	// 画像	
	let image;
	// Y速度
	let speedY;

	// コインのタイプ1
	if(coinType == coinGold) {
		image = coin1;
		speedY = 10;
	}
	/////////////////////////////////////////////////////////
	// ★☆★コインの種類を増やそう！★☆★

	//コインのタイプ2
	if(coinType == coinSilver) {
		image = coin2;
		speedY = 10;
	}

	//コインのタイプ3
	if(coinType == coinBronze) {
		image = coin3;
		speedY = 10;
	}

	/////////////////////////////////////////////////////////	
	if(image == null)
	{
		return;
	}

	// 生成
	coinTypeSpawn(
		i,				// 何番目
		image,			// 画像
		x,				// X位置
		0,				// Y位置
		128,			// 横幅
		128,            // 縦幅
		0,         		// X速度
		speedY,    	 	// Y速度
		coinType);		// タイプ

}

// スコアで背景の画像を変更する
function coinScore()
{
	let i = 0;
	for (; i < coinNum; i++)
	{
        // コイン空き番号検索
        if (coin[i] == null) {
            continue;
        }
		// プレイヤーとの当たり判定
		if(rectAngleHit(playerX,playerY,playerWidth/2,playerHeight,
			coin[i].x,coin[i].y,coin[i].width / 2,coin[i].height))
		{
			if(coin[i].type == coinGold)
			{
				score = score + 5;
				coinCount = coinCount + 1;
				sounds[ 'assets/sound/get.mp3' ].start();
			}
			else if(coin[i].type == coinSilver)
			{
				score = score + 3;
				coinCount = coinCount + 1;
				sounds[ 'assets/sound/get.mp3' ].start();
			}
			else if(coin[i].type == coinBronze)
			{
				score = score + 1;
				coinCount = coinCount + 1;
				sounds[ 'assets/sound/get.mp3' ].start();
			}
			// コインの枚数によってSEを変更する
			if(coinCount == 10)
			{
				sounds[ 'assets/sound/score_middle.mp3' ].start();
			}
			else if(coinCount == 20)
			{
				sounds[ 'assets/sound/score_middle.mp3' ].start();
			}
			else if(coinCount == 30)
			{
				sounds[ 'assets/sound/score_high.mp3' ].start();
			}
			coin[i] = null;
		}
		// 画面外に出たら
		else if(coin[i].y > screenSizeH - 160)
		{
			// コインを空きにする
			coin[i] = null;
		}
	}
}

function bgChange()
{
	// 15秒
	if(gameCurrentTime > 15000)
	{
		bg = bg3;
	}
	// 10秒
	else if(gameCurrentTime > 10000)
	{
		bg = bg2;
	}
	// それ以外
	else
	{
		bg = bg1;
	}
}

// プレイヤーアニメーション
function playerAnimation()
{
	// アニメーション速度調整
	--playerAnimSpeed;
	// 待機モーション
	if (playerAnimSpeed <= 0)
	{
		playerAnim++;
		playerAnimSpeed = 30;
		playerAnim %= 4;
	}
}