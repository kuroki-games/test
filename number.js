// number.js

let numberImage = new Array(10);	// 番号画像

// 番号初期化
function numberInitialize()
{
	// レベル画像初期化
	let i = 0;
	for (; i < 10; i++)
	{
		numberImage[i] = spriteCreate('assets/number/' + i + '.png');
	}
}

// 番号取得
function getNumber(n)
{
	return numberImage[n];
}