// input.js
let input = {};			// キー操作
let inputTouch = 0;
let inputStartX = 0;			// スタートX位置
let inputStartY = 0;			// タッチ開始 Y位置
let inputMoveX = 0;			// スワイプ中 X位置
let inputMoveY = 0;			// スワイプ中 Y位置
let inputDist = 30;			// スワイプを関する最低距離
let inputIsOneSwipe = false;	// スワイプ1回判定
let inputIsPush = false;		// 押したか判定
let inputIsTap = false;		// タップしたかどうか
let inputIsTouch = false;		// タッチしたかどうか

// キー操作初期化
function inputInitialize()
{
	// キーボード操作
	//なにかキーが押されたとき
	addEventListener('keypress', keyPressFunc, { passive: false });
	//なにかキーが押されたとき
	addEventListener('keydown', keyDownFunc, { passive: false });
	//キーがはなされたとき
	addEventListener('keyup', keyUpFunc, { passive: false });

	// スマホ操作
	// タップしたとき
	addEventListener('touchstart', touthStartFunc, { passive: false });
	// タップを離したとき
	addEventListener('touchend', touthEndFunc, { passive: false });
	// タップしたまま移動中
	addEventListener('touchmove', touthMoveFunc, { passive: false });
}

// 操作更新
function inputUpdate()
{
	inputIsTap = false;
}

// キーボードが押されたとき
function isKeyPush(keyCode)
{
	if(inputIsTouch)
	{
		if(keyCode == keyUpArrow)
		{
			// 上にスワイプしたとき 
			if(inputStartY > inputMoveY && inputStartY > inputMoveY + inputDist&&!inputIsOneSwipe) {
				inputIsOneSwipe = true;
				return true;
			}
		}
		else if(keyCode == keyDownArrow)
		{
			// 下にスワイプしたとき
			if(inputStartY < inputMoveY && inputStartY + inputDist < inputMoveY&&!inputIsOneSwipe)
			{
				inputIsOneSwipe = true;
				return true;
			}
		}
		else if(keyCode == keyLeftArrow)
		{
		    // 左にスワイプしたとき 
			if(inputStartX > inputMoveX && inputStartX > inputMoveX + inputDist&&!inputIsOneSwipe) {
				inputIsOneSwipe = true;
				return true;
			}
		}
		else if(keyCode == keyRightArrow)
		{
        	// 右にスワイプしたとき
        	if(inputStartX < inputMoveX && inputStartX + inputDist < inputMoveX&&!inputIsOneSwipe)
        	{
				inputIsOneSwipe = true;
            	return true;
        	}
		}
	}
	if (inputIsTap && !inputIsTouch)
	{
		if(keyCode == keyUpArrow || keyCode == keyDownArrow || keyCode == keyLeftArrow || keyRightArrow)return false;
		inputIsTap = false;
		return true;
	}
	else if (input[keyCode] && !inputIsPush)
	{
		inputIsPush = true;
		return true;
	}
	return false;
}

// キーボードが長押されたとき
function isKeyPress(keyCode)
{
	// スマホ操作
	if (inputIsTouch)
	{
		if (keyCode == keyLeftArrow)
		{
			// 左にスワイプしたとき 
			if (inputStartX > inputMoveX && inputStartX > inputMoveX + inputDist)
			{
				return true;
			}
		}
		else if (keyCode == keyRightArrow)
		{
			// 右にスワイプしたとき
			if (inputStartX < inputMoveX && inputStartX + inputDist < inputMoveX)
			{
				return true;
			}
		}
	}
	else 
	{
		if (input[keyCode]) return true;
	}

	return false;
}

// キーボードが押されたときに発動する関数
function keyPressFunc(e)
{
	input[e.keyCode] = true;
}

// キーボードが押されたときに発動する関数
function keyDownFunc(e)
{
	input[e.keyCode] = true;
}

// キーボードが離れたら発動する関数
function keyUpFunc(e)
{
	inputIsPush = false;
	input[e.keyCode] = false;
}

// 指でタッチが押されたときに発動する関数
function touthStartFunc(e)
{
	e.preventDefault();
	inputIsTap = true;
	inputTouch = e.touches[0];
	inputStartX = e.touches[0].pageX;
	inputStartY = e.touches[0].pageY;
}

// 指で動かされたときに発動する関数
function touthMoveFunc(e)
{
	e.preventDefault();
	inputIsTouch = true;
	inputIsTap = false;
	inputMoveX = e.touches[0].pageX;
	inputMoveY = e.touches[0].pageY;
}

// 指が離れたときに発動する関数
function touthEndFunc(e)
{
	e.preventDefault();
	inputIsTap = false;
	inputIsTouch = false;
	inputIsOneSwipe = false;
}