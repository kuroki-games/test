// canvasSetting.js
const screenSizeW = 720;	// スクリーンサイズ横
const screenSizeH = 1280;	// スクリーンサイズ縦
let ratio;					// 比
let eyeCatchImage;
// キャンバス初期化
function canvasInitialize()
{
	// 背景を黒にする
	document.body.style.setProperty("background-color", "#000000")
	//canvas要素を作成
	canvas = document.createElement('canvas');
	//作成したcanvas要素をbodyタグに追加
	document.body.appendChild(canvas);
	//canvasの横幅
	canvas.width = screenSizeW;
	//canvasの縦幅
	canvas.height = screenSizeH;
	// キャンバスの位置を中心に移動する
	canvas.style.setProperty("margin", "0px auto");
	// アイキャッチ画像
	eyeCatchImage = spriteCreate('assets/img/eyeCatch.png');
	// FPS初期化
	fpsInitialize();
	//ブラウザのサイズが変更されたとき、ReSizeを呼び出す
	addEventListener('resize', reSize, { passive: true });
	//ReSizeを呼び出す
	reSize();
	// キー操作初期化
	inputInitialize();
	// 操作があるとすべての音声ファイルを一瞬だけ再生する (再生された音声ファイルであれば、あとはいつでも再生できる)
	waitManipulation(canvas);
}

// キャンバスクリア
function canvasClear()
{
	// コンテキストを取得(キャンバスに描画するために取得する)
	const ctx = canvas.getContext('2d');
	// 色を黒にする
	ctx.fillStyle = '#000000';
	// 画面を黒で塗りつぶす
	ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// 操作があるまで描画
function waitManipulationRender()
{
	// 画面を操作していない場合表示
	if (!isAlreadyTouched)
	{
		spriteRenderPosUi(eyeCatchImage, 0, 0);
	} //textRender('タップ、またはなにかキーを押してね！',20,200,38,'#ff0000');
}

// サイズ変更
function reSize()
{
	// ブラウザとcanvasの比率の、縦と横を計算し、小さいほうをratioに代入する
	ratio = Math.min(innerWidth / canvas.width, innerHeight / canvas.height);
	// canvasのサイズを、ブラウザに合わせて変更する
	canvas.style.width = canvas.width * ratio + 'px';
	canvas.style.height = canvas.height * ratio + 'px';
}

// 操作があるまで待機
function waitManipulation(canvas)
{
	// すべての音声を再生する
	const playAllSounds = e =>
	{
		// デフォルトのイベントを発生させない
		e.preventDefault();
		// 画面にタッチ
		isAlreadyTouched = true;

		// 音声を再生するためのプロミスを入れておく配列
		const playPromises = [];

		// 音声を全て再生する 自動再生できるようにすべて同時再生している
		for (let sound in sounds)
		{
			// 音声を読み込み
			sounds[sound].load();
			// 音声をミュートにする
			sounds[sound].muted = true;
			// playPromisesに追加
			playPromises.push(sounds[sound].play());
		}

		// Promiseが成功か失敗かのチェーン
		Promise.all(playPromises).then(() =>
		{
			// 成功した場合は全ての音をストップする
			for (let sound in sounds)
			{
				sounds[sound].stop();
			}
		}).catch(err =>
		{
			// 失敗した場合はエラーを表示
			console.log(err);
		});

		//音声を再生するときのエラーを防ぐために、すこしだけ待つ
		setTimeout(() =>
		{
			hasFinishedSetting = true;
		}, 100);
	}

	// タッチが離れたときや、なにかキーが押されて離されたとき、PlayAllSoundsを呼び出す
	addEventListener('touchend', playAllSounds, { passive: false, once: true });
	addEventListener('keyup', playAllSounds, { passive: false, once: true });
}

//最大値・最小値を引数に持つ関数
function randomSet(min, max)
{
	let random = Math.floor(Math.random() * (max + 1 - min)) + min;

	return random;
}