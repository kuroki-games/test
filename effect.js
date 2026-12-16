// effect.js

const effectMax = 1000;    // エフェクト最大数
const effectTornado = 0;   // トルネード
const effectScore = 1;      // スコア

let effects = new Array(effectMax);    // エフェクト最大数
let effectImage;                        // エフェクト画像

// エフェクト
class Effect
{
    // コンストラクタ
    constructor(img, x, y, width, height)
    {
        // 画像
        this.img = img;
        // X位置
        this.x = x;
        // Y位置
        this.y = y;
        // 横幅
        this.width = width;
        // 縦幅
        this.height = height;
        // X速度
        this.vx = 0;
        // Y速度
        this.vy = 0;
        // ループ回数
        this.loop = 0;
        // 生存時間
        this.count = 0;
        // コマ数
        this.koma = 0;
        // 合計枚数
        this.total = 0;
        // アニメーション速度
        this.speed = 0;
        // 時間指定
        this.timeMax = 0;
        // アニメーションするのか
        this.isAnim = true;
        // 生存しているか
        this.isAlive = true;
    }
    // 更新
    update()
    {
        // 生存していなかったら何もしない
        if (!this.isAlive) return;
        if(this.isAnim == true)
        {
            // ループ回数が-1でなければ
            if (this.loop > -1)
            {
                // エフェクトアニメーション再生
                this.count++;
                if (this.count >= this.speed)
                {
                    this.count = 0;
                    this.koma++;
                    // コマが最後まで進んだらコマを最初にしてループ回数を減らす
                    if (this.koma > this.total)
                    {
                        this.koma = 0;
                        this.loop--;
                    }
                }
            }
            // もしループ回数がなくなったら
            if (this.loop <= -1)
            {
                this.isAlive = false;
            }
        }
        else
        {
            this.count++;
            if(this.count >= this.timeMax)
            {
                this.isAlive = false;
            }
            if(typeof playerX != 'undefined'&&typeof playerY != 'undefined')
            {
                let y = playerY - playerHeight / 2 + this.vy*this.count;
                this.x = playerX + playerWidth / 4;
                this.y = y;
                return;
            }
        }
        this.x += this.vx;
        this.y += this.vy;
    }
    // 描画
    render()
    {
        // 生存していなかったら何もしない
        if (!this.isAlive) return;

        if(this.isAnim == true)
        {
            spriteMatrixRender(this.img,
                this.x, this.y,
                this.width, this.height,
                this.width, this.height,
                this.koma);
        }
        else
        {
            spriteRenderPos(this.img,this.x,this.y);
        }
    }
};

// エフェクト初期化
function effectInitialize()
{
    // 初期化
    for (let i = 0; i < effectMax; i++)
    {
        effects[i] = null;
    }
}

// エフェクト更新
function effectUpdate()
{
    for (let i = 0; i < effectMax; i++)
    {
        if (effects[i] != null)
        {
            effects[i].update();
            // エフェクトが生存しなくなったら
            if (effects[i].isAlive == false)
            {
                // 空きを作る
                effects[i] = null;
            }
        }
    }
}

// エフェクト描画
function effectRender()
{
    for (let i = 0; i < effectMax; i++)
    {
        if (effects[i] != null)
        {
            effects[i].render();
        }
    }
}

// エフェクトセット
function effectSet(img, x, y, width, height, type)
{
    for (let i = 0; i < effectMax; i++)
    {
        // もし空きを見つけたら
        if (effects[i] == null)
        {
            // 空きを埋める
            effects[i] = new Effect(img, x, y, width, height);
            // 種類別
            switch (type)
            {
                case effectTornado:
                    effects[i].total = 5;   // 枚数設定
                    effects[i].speed = 5;   // アニメーション速度
                    break;
                case effectScore:
                    effects[i].vy = -1;
                    effects[i].timeMax = 30;
                    effects[i].isAnim = false;
                    break;
            }
            break;
        }
    }
}