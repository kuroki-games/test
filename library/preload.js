// PreLoad.js
let sounds = [];                // 音声
let isAlreadyTouched = false;   // 画面がすでにタッチされたかどうか
let hasFinishedSetting = false; // 設定が終わったかどうか
let preLoadPromises = [];       // プリロードプロミス(非同期処理するもの)

// プリロード
// 引数指定しなかったら素材を制限なくいれることができる
function preLoad()
{
    // 素材の数繰り返す
    for (let i = 0; i < assets.length; i++)
    {
        // preloadPromises[i]にプロミスを追加する
        preLoadPromises[i] = new Promise((resolve, reject) =>
        {
            if (assets[i].match(/\.(jpg|jpeg|png|gif)$/i))
            {
                let img = new Image();
                // img.srcに、引数で指定した画像ファイルを代入
                img.src = assets[i];

                // 読み込み成功
                img.addEventListener('load', () =>
                {
                    resolve();
                }, { passive: true, once: true });

                // 読み込み失敗
                img.addEventListener('error', () =>
                {
                    reject('「${assets[i]}」は読み込めません！');
                }, { passive: true, once: true });
            }
            // ファイルの拡張子が、wav、wave、mp3、oggのどれかのとき
            else if (assets[i].match(/\.(wav|wave|mp3|ogg)$/i))
            {
                // soundにSoundを追加する
                let sound = new Sound();
                // sound.srcに音声ファイルを代入
                sound.src = assets[i];
                // soundsに読み込んだ音声を入れておく
                sounds[assets[i]] = sound;
                // 音声を読み込み
                sounds[assets[i]].load();

                // サウンドが読み込み終わったら成功
                sound.addEventListener('canplaythrough', () =>
                {
                    resolve();
                }, { passive: true, once: true });

                // サウンドが読み込めなければ失敗
                sound.addEventListener('error', () =>
                {
                    reject(`「${assets[i]}」は読み込めません！`);
                }, { passive: true, once: true });
            }
            else
            {
                //エラーということで、reject()を呼び出す
                reject(`「${assets[i]}」の形式は、プリロードに対応していません！`);
            }
        });
    }
}

// プリロードなどの設定が終わった後に実行する callbackにプリロードなどの設定が終わったあとに実行したいプログラム
// callback : プリロードなどの設定が終わったあとに実行したいプログラム
function preLoaded(callback)
{
    // 失敗したらエラーをコンソール表示する
    Promise.all(preLoadPromises).then(result =>
    {
        callback();
    }).catch(reject =>
    {
        console.error(reject);
    });
}