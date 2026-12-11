export const SOURCE_WIDTH = 480
export const SOURCE_HEIGHT = 360

interface FloristSceneArgs {
  accent: string
  idPrefix: string
}

/** 原创 4:3 街边花店插图内容，供原稿与结果预览 SVG 共用同一套原图坐标绘制。 */
export function FloristArtwork({ accent, idPrefix }: FloristSceneArgs) {
  return (
    <>
      <defs>
        <linearGradient id={`${idPrefix}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dce9f2" />
          <stop offset="100%" stopColor="#f5ede0" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fbfd" />
          <stop offset="100%" stopColor="#d3e3ea" />
        </linearGradient>
      </defs>

      {/* 天空与远景 */}
      <rect width={SOURCE_WIDTH} height={SOURCE_HEIGHT} fill={`url(#${idPrefix}-sky)`} />
      <circle cx="386" cy="52" r="24" fill="#fae0a8" opacity="0.85" />
      <path d="M18 68Q42 52 68 68Q84 62 98 72H18Z" fill="#ffffff" opacity="0.72" />
      <path d="M244 48Q270 34 294 48Q310 42 326 52H244Z" fill="#ffffff" opacity="0.65" />

      {/* 店铺立面墙体 */}
      <rect x="20" y="76" width="440" height="214" rx="4" fill="#efe4d3" stroke="#b9a993" strokeWidth="1.5" />
      <rect x="20" y="76" width="440" height="16" fill="#d9cab4" />
      <path d="M20 264H460M20 278H460" stroke="#cbbba4" strokeWidth="1" />

      {/* 人行道与地砖 */}
      <rect x="0" y="290" width={SOURCE_WIDTH} height="70" fill="#d5cbbd" />
      <path d="M0 290H480M0 322H480" stroke="#b4a795" strokeWidth="1.5" />
      <path
        d="M72 290L48 360M168 290L156 360M268 290L268 360M368 290L382 360M444 290L466 360"
        stroke="#bfb3a2"
        strokeWidth="1"
      />

      {/* 左侧主体：花店招牌与入口 */}
      <g>
        <path d="M72 76V46M166 76V46" stroke="#5b4636" strokeWidth="3" />
        <rect x="46" y="34" width="146" height="40" rx="8" fill="#2d4039" stroke="#1e2d27" strokeWidth="2" />
        <rect x="52" y="40" width="134" height="28" rx="5" fill="none" stroke="#e9dbc2" strokeWidth="1" opacity="0.75" />
        <circle cx="71" cy="54" r="6" fill={accent} />
        <circle cx="71" cy="54" r="2.2" fill="#f7ebd2" />
        <text x="124" y="53" textAnchor="middle" fontSize="13" fontWeight="700" fill="#f7ebd2" letterSpacing="2">
          花间小铺
        </text>
        <text x="124" y="64" textAnchor="middle" fontSize="7.5" fill="#d3c5ad" letterSpacing="1.6">
          CORNER FLORIST
        </text>

        {/* 条纹遮阳雨棚 */}
        <path d="M36 96H204L214 132H26Z" fill="#c96b4b" />
        <path d="M60 96H84L80 132H54Z" fill="#f6efe2" />
        <path d="M108 96H132L132 132H108Z" fill="#f6efe2" />
        <path d="M156 96H180L186 132H160Z" fill="#f6efe2" />
        {[38, 64, 90, 116, 142, 168, 194].map((cx, index) => (
          <circle key={cx} cx={cx} cy="132" r="12" fill={index % 2 === 0 ? "#c96b4b" : "#f6efe2"} />
        ))}
        <path d="M26 132H214" stroke="#9b4c32" strokeWidth="1.2" opacity="0.45" />

        {/* 木框半玻璃店门 */}
        <rect x="64" y="144" width="94" height="146" rx="3" fill="#4f6d5c" stroke="#31443a" strokeWidth="2" />
        <rect
          x="75"
          y="156"
          width="72"
          height="72"
          rx="2"
          fill={`url(#${idPrefix}-glass)`}
          stroke="#31443a"
          strokeWidth="1.5"
        />
        <path d="M111 156V228M75 192H147" stroke="#4f6d5c" strokeWidth="2" />
        <rect x="92" y="182" width="38" height="18" rx="3" fill="#f6efe2" stroke="#5b4636" strokeWidth="1.2" />
        <text x="111" y="194" textAnchor="middle" fontSize="8" fontWeight="700" fill="#2d4039">
          OPEN
        </text>
        <circle cx="145" cy="246" r="3.5" fill="#e5b95b" />
        <rect x="75" y="240" width="60" height="38" rx="2" fill="#3f594a" />

        {/* 门口陶盆与阶梯花架 */}
        <path d="M32 252H56L52 292H36Z" fill="#b96d49" stroke="#7d442b" strokeWidth="1.4" />
        <circle cx="38" cy="244" r="9" fill="#4f7c59" />
        <circle cx="49" cy="240" r="10" fill="#3d6948" />
        <circle cx="44" cy="232" r="5" fill="#f2b84b" />
        <circle cx="35" cy="238" r="4" fill="#eb7a67" />

        <path d="M168 232H208V292H168Z" fill="#a88462" stroke="#6f5239" strokeWidth="1.4" />
        <path d="M168 258H208" stroke="#6f5239" strokeWidth="1.4" />
        <rect x="175" y="216" width="14" height="16" rx="2" fill="#d9895b" />
        <circle cx="182" cy="208" r="8" fill="#5d8c5a" />
        <circle cx="182" cy="204" r="4.5" fill="#e86e68" />
        <rect x="192" y="218" width="12" height="14" rx="2" fill="#6f90a2" />
        <circle cx="198" cy="211" r="7" fill="#4c7a52" />
        <circle cx="198" cy="207" r="4" fill="#f4cb58" />
      </g>

      {/* 中间过渡：复古街灯与悬挂花篮 */}
      <g>
        <rect x="234" y="106" width="8" height="188" fill="#3b454c" />
        <rect x="228" y="280" width="20" height="16" rx="3" fill="#2c343a" />
        <path d="M238 118H264Q272 118 272 128" fill="none" stroke="#3b454c" strokeWidth="3" />
        <path d="M228 106L238 88L248 106Z" fill="#2c343a" />
        <rect x="231" y="96" width="14" height="12" rx="2" fill="#fce49c" />
        <path d="M262 142H282L278 156H266Z" fill="#b06b49" />
        <path d="M272 128L264 142M272 128L280 142" stroke="#4c555c" strokeWidth="1.2" />
        <circle cx="266" cy="138" r="6" fill="#4f8057" />
        <circle cx="277" cy="139" r="6" fill="#3f6e48" />
        <circle cx="272" cy="134" r="4" fill="#f0836c" />
      </g>

      {/* 右侧主体：拱形花艺橱窗 */}
      <g>
        <path d="M284 134A82 54 0 0 1 448 134V250H284Z" fill="#384e46" />
        <path d="M294 136A72 44 0 0 1 438 136V242H294Z" fill={`url(#${idPrefix}-glass)`} />
        <path d="M366 92V242M294 152H438" stroke="#384e46" strokeWidth="3" />
        <rect x="296" y="216" width="140" height="24" fill="#caa47a" />

        {/* 向日葵瓶插 */}
        <path d="M316 196H338L334 218H320Z" fill="#6b8ea3" />
        <path
          d="M327 196V162M327 186L314 172M327 184L342 170"
          stroke="#42724d"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="327" cy="156" r="13" fill="#f3be44" />
        <circle cx="327" cy="156" r="5.5" fill="#6b4528" />
        <circle cx="311" cy="169" r="9.5" fill="#f5ca5a" />
        <circle cx="311" cy="169" r="4" fill="#6b4528" />

        {/* 粉色绣球高瓶 */}
        <path d="M356 184H378L375 218H359Z" fill="#d98b6c" />
        <path d="M367 184V146" stroke="#3f6d4a" strokeWidth="2.4" />
        <circle cx="367" cy="140" r="14" fill="#e67f8c" />
        <circle cx="356" cy="147" r="9" fill="#f19ba5" />
        <circle cx="378" cy="147" r="9" fill="#dd6e7d" />
        <circle cx="367" cy="133" r="7" fill="#f7b7be" />

        {/* 绿叶与主题色花瓶 */}
        <path d="M398 192H418L415 218H401Z" fill="#e6d6bd" stroke="#998268" strokeWidth="1.2" />
        <ellipse cx="400" cy="176" rx="7" ry="15" transform="rotate(-24 400 176)" fill="#4d7e58" />
        <ellipse cx="416" cy="174" rx="7" ry="15" transform="rotate(22 416 174)" fill="#3b6b47" />
        <circle cx="408" cy="162" r="8" fill={accent} />
        <circle cx="408" cy="162" r="3" fill="#f7ebd2" />

        {/* 窗外木花箱与垂吊植物 */}
        <rect x="278" y="248" width="176" height="32" rx="4" fill="#8f5d3e" stroke="#5d3b26" strokeWidth="1.6" />
        <path d="M278 264H454" stroke="#5d3b26" strokeWidth="1.2" />
        {[296, 326, 356, 386, 416, 438].map((x, index) => (
          <g key={x}>
            <circle cx={x} cy="245" r="11" fill={index % 2 === 0 ? "#4a7a54" : "#3b6745"} />
            <circle
              cx={x + (index % 2 === 0 ? 3 : -3)}
              cy="240"
              r="4.2"
              fill={index % 3 === 0 ? "#f4c552" : index % 3 === 1 ? "#ef7e6e" : "#f8f4ea"}
            />
          </g>
        ))}

        {/* 橱窗斜反光 */}
        <path d="M312 120L334 98M322 132L356 98" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      </g>
    </>
  )
}
