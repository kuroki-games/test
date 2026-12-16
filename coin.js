// coin.js
const coinMotionMax = 4;         // コインモーション最大
const coinAnimationSpeed = 60;   // コインアニメーション速度
let coin = [];              // コイン
let coin1;					// コイン金
let coin2;					// コイン銀
let coin3;					// コイン銅
let coinSpawnCount;			// コイン出現カウント
let coinSpeedY;             // コインのYの速度
let coinSpawnRate;          // コインの出現レート

// コイン初期化
function coinInitialize()
{
    // コインを全て空きの状態にする
	for ( let i = 0; i < coinNum; i++)
	{
		coin[i] = null;
	}
	// コインの画像読み込み
	coin1 = spriteCreate('assets/img/coin1.png');
	coin2 = spriteCreate('assets/img/coin2.png');
	coin3 = spriteCreate('assets/img/coin3.png');

    coinSpawnCount = 0;
}

// コイン更新
function coinUpdate(c)
{
    // アニメーション再生
    if(--c.animSpeed <= 0)
    {
        c.anim++;
        c.animSpeed = coinAnimationSpeed;
        c.anim %= coinMotionMax;

    }
    // 移動させる
    c.x += c.vx;
    c.y += c.vy;
}

// コイン描画
function coinRender(c)
{
	spriteMatrixRender(c.img,
        c.x, c.y,
        c.img.width/ 3 ,c.img.height,
        c.width,c.height,
        c.animMotion[c.anim]);
}

// コインのタイプ指定して出現
function coinTypeSpawn(num,image,x,y,width,height,vx,vy,type)
{
    coin[num] = new Object();
    coin[num].img = image;
    coin[num].x = x;
    coin[num].y = y;
    coin[num].vx = vx;
    coin[num].vy = vy;
    coin[num].width = width;
    coin[num].height = height;
    coin[num].anim = 0;
    coin[num].animMotion = [ 0, 1, 2, 1, ];
    coin[num].animSpeed = coinAnimationSpeed;
    coin[num].type = type;
    coin[num].count = 0;
}

// コインマネージャー更新
function coinManagerUpdate()
{
    for ( let i = 0; i < coinNum; i++)
	{
        // コインが空きでなければ
        if(coin[i] != null)
        {
            // コイン更新
            coinUpdate(coin[i]);
        }
	}
}

// コインマネージャー描画
function coinManagerRender()
{
    for (let i = 0; i < coinNum; i++)
	{
        // コインが空きてなければ
		if (coin[i] != null)
		{
            // コイン描画
            coinRender(coin[i]);
		}
	}
}

// コインマネージャーリセット
function coinManagerReset()
{
    for (let i = 0; i < coinNum; i++)
	{
        // コインが空きてなければ
        if(coin[i] != null)
        {
            coin[i] = null;
        }
	}
}