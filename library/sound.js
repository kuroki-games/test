// sound.js
// Soundクラス Audioを継承
class Sound extends Audio
{
	// コンストラクタ
	constructor(src)
	{
		// 親クラスのコンストラクタを呼び出す
		super(src);
		// autoplayを無効にする
		this.autoplay = false;
	}

	// 音声再生
	start()
	{
		// 再生中のの音源を先頭にする
		this.currentTime = 0;
		// ミュートを無効にする
		this.muted = false;
		// 音声を再生
		this.play();
	}

	// 音声ループ
	loop()
	{
		// ループ再生されるようにする
		super.loop = true;
		// 音声再生
		this.start();
	}

	// 音声を停止
	stop()
	{
		// 音声を一時停止する
		this.pause();
		// 再生場所を最初に戻す
		this.currentTime = 0;
	}
}