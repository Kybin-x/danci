// ==========================================
// 1. 词库配置区域（您可以向下继续粘贴补充）
// ==========================================
const wordList = [
    { word: "abandon", phonetic: "/ə'bændən/", meaning: "v.遗弃;离开;放弃;终止" }, // [2]
    { word: "abdicate", phonetic: "/'æbdıket/", meaning: "v.退位、放弃" }, // [1]
    { word: "abide", phonetic: "/ə'baid/", meaning: "v.遵守、忍受" }, // [1]
    { word: "able", phonetic: "/'eibl/", meaning: "adj.能;有能力的;能干的" }, // [2]
    { word: "abolish", phonetic: "/ə'ba:lıs/", meaning: "vt.废除,废止;取消,革除" }, // [2]
    { word: "abound", phonetic: "/ə'baund/", meaning: "v.充满;到处都是" }, // [1]
    { word: "absolute", phonetic: "/'æbsəlut/", meaning: "adj.绝对的、专制的" }, // [1]
    { word: "abstract", phonetic: "/'æbstrækt/", meaning: "adj.纯理论的;抽象的" }, // [2]
    { word: "abundantly", phonetic: "/ə'bandəntli/", meaning: "adv.大量地、非常地" }, // [1]
    { word: "abuse", phonetic: "/ə'bjus/", meaning: "v/n.虐待、滥用" }, // [1]
    { word: "academy", phonetic: "/ə'kædəmi/", meaning: "n.学院;研究院;学会" }, // [2]
    { word: "accelerate", phonetic: "/ək' selǝreit/", meaning: "vt.使...加快;使...增速" }, // [2]
    { word: "accept", phonetic: "/ǝk' sept/", meaning: "vt.接受;承认;承担" }, // [2]
    { word: "access", phonetic: "/'ækses/", meaning: "n.通道;进入;使用权" }, // [2]
    { word: "accommodate", phonetic: "/ə'ka:mədeit/", meaning: "v.容纳、(使)适应" }, // [3]
    { word: "accompany", phonetic: "/ə'kampəni/", meaning: "vt.陪伴,伴随;伴奏" }, // [3]
    { word: "accomplish", phonetic: "/ə'ka:mplis/", meaning: "vt.完成;实现;达到" }, // [3]
    { word: "account", phonetic: "/ə'kaunt/", meaning: "v.占比、解释 n.账户、资料" }, // [1]
    { word: "accumulate", phonetic: "/ə'kju:mjǝlext/", meaning: "vi.累积;积聚 vt.积攒" }, // [3]
    { word: "accuracy", phonetic: "/'ækjərəsi/", meaning: "n.精确(性)、准确(性)" }, // [1]
    { word: "accurate", phonetic: "/'ækjərət/", meaning: "adj.精确的" }, // [3]
    { word: "accuse", phonetic: "/ə'kju:z/", meaning: "vt.控告,指控;谴责" }, // [3]
    { word: "achieve", phonetic: "/ə'tsiv/", meaning: "vt.取得;获得;实现;成功" }, // [3]
    { word: "acknowledge", phonetic: "/ək'na:lıdz/", meaning: "v.承认、认可" }, // [1]
    { word: "acquire", phonetic: "/ə'kwaır/", meaning: "v.获得、习得" }, // [1]
    { word: "action", phonetic: "/'ækfn/", meaning: "n.行动;活动;功能;战斗" }, // [4]
    { word: "activate", phonetic: "/'æktǝ'vet/", meaning: "v.刺激、激发" }, // [5]
    { word: "acute", phonetic: "/ə'kjut/", meaning: "adj.严重的、急性的" }, // [5]
    { word: "adaptable", phonetic: "/ə'dæptəbl/", meaning: "adj.适合的、能适应的" }, // [5]
    { word: "adequate", phonetic: "/'ædıkwǝt/", meaning: "adj.充足的、充分的" }, // [5]
    { word: "adhere", phonetic: "/əd'hır/", meaning: "v.坚持、遵守" }, // [5]
    { word: "adjoining", phonetic: "/ə'dzəının/", meaning: "adj.邻接的、相邻的" }, // [5]
    { word: "adjust", phonetic: "/ə'dzast/", meaning: "v.调整、适应" }, // [5]
    { word: "administration", phonetic: "/əd,mını'strefən/", meaning: "n.管理、(美国)政府" }, // [5]
    { word: "admire", phonetic: "/əd'maır/", meaning: "v.钦佩、欣赏" }, // [5]
    { word: "admit", phonetic: "/əd'mit/", meaning: "v.承认" }, // [5]
    { word: "adopt", phonetic: "/ə'dapt/", meaning: "v.收养、采纳" }, // [5]
    { word: "adornment", phonetic: "/ə'də:nmənt/", meaning: "n.装饰(品)" }, // [5]
    { word: "advocate", phonetic: "/'ædvǝkeit/", meaning: "v.提倡、拥护 n.支持者、拥护者" }, // [5]
    { word: "aesthetics", phonetic: "/ες'θετικς/", meaning: "n.美学;美的哲学" }, // [6]
    { word: "affect", phonetic: "/ə'fekt/", meaning: "vt.影响;感染;感动" }, // [6]
    { word: "agency", phonetic: "/'eidzənsi/", meaning: "n.代理,中介;代理处,经销处" }, // [6]
    { word: "aggregate", phonetic: "/'ægrigǝt/", meaning: "n.合计;集合体 v.总计" }, // [6]
    { word: "agreement", phonetic: "/ə'gri:mənt/", meaning: "n.协议;同意,一致" }, // [6]
    { word: "agriculture", phonetic: "/'ægrıkaltfər/", meaning: "n.农业;农耕;农业生产" }, // [6]
    { word: "aid", phonetic: "/eid/", meaning: "n.援助;帮助 v.援助" }, // [6]
    { word: "alliance", phonetic: "/ə'laıəns/", meaning: "n.联盟,联合;联姻" }, // [7]
    { word: "allocate", phonetic: "/'ælǝkeit/", meaning: "vt.分配;拨出" }, // [7]
    { word: "alone", phonetic: "/ə'loʊn/", meaning: "adj.独自的;单独的;孤独的" }, // [7]
    { word: "alter", phonetic: "/'ɔltə/", meaning: "v.改变、更改" }, // [8]
    { word: "alternative", phonetic: "/ɔl't3:rnətıv/", meaning: "adj.供选择的 n.二中择一" }, // [7]
    { word: "amateur", phonetic: "/'æmə.tfor/", meaning: "adj.业余的 n.业余爱好者" }, // [8]
    { word: "amazing", phonetic: "/ə'mezıŋ/", meaning: "adj.令人惊讶的" }, // [8]
    { word: "ambiguous", phonetic: "/æm'bıgjuəs/", meaning: "adj.模糊不清的,模棱两可的" }, // [7]
    { word: "ambition", phonetic: "/æm'bıfən/", meaning: "n.雄心、志向" }, // [8]
    { word: "amend", phonetic: "/ə'mend/", meaning: "vt.修改;改善,改进" }, // [7]
    { word: "among", phonetic: "/ǝ'mʌŋ/", meaning: "prep.在...中间;在...之中" }, // [7]
    { word: "amount", phonetic: "/ə'maʊnt/", meaning: "n.数量,数额 v.总计,合计" }, // [9]
    { word: "amplify", phonetic: "/'æmplıfar/", meaning: "v.扩大、加强" }, // [8]
    { word: "analogous", phonetic: "/ə'næləgəs/", meaning: "adj.类似的;可比拟的" }, // [9]
    { word: "analyze", phonetic: "/'ænəlaız/", meaning: "vt.对...进行分析,分解" }, // [9]
    { word: "animate", phonetic: "/'ænımert/", meaning: "vt.使有生气;使活泼 adj.有生命的" }, // [9]
    { word: "animation", phonetic: "/ænı'mersn/", meaning: "n.活泼,生气;动画片" }, // [9]
    { word: "annoy", phonetic: "/ə'nəı/", meaning: "v/n.困扰、烦扰" }, // [8]
    { word: "annual", phonetic: "/'ænjuəl/", meaning: "adj.年度的、每年的" }, // [9]
    { word: "anonymity", phonetic: "/'ænə'nıməti/", meaning: "n.匿名" }, // [8]
    { word: "anthropology", phonetic: "/ænərə'pa:lədzi/", meaning: "n.人类学" }, // [9]
    { word: "anticipate", phonetic: "/æn'tısə'pet/", meaning: "v.预测、预料" }, // [8]
    { word: "apparent", phonetic: "/ə'pærənt/", meaning: "adj.明显的" }, // [8]
    { word: "appeal", phonetic: "/ə'pil/", meaning: "v/n.吸引、请求、上诉" }, // [8]
    { word: "appease", phonetic: "/ə'pi:z/", meaning: "v.安抚、抚慰" }, // [8]
    { word: "apply", phonetic: "/ə'plaı/", meaning: "v.运用、适用、申请" }, // [8]
    { word: "appoint", phonetic: "/ə'point/", meaning: "v.指定、任命" }, // [8]
    { word: "appreciate", phonetic: "/ə'prifiet/", meaning: "v.感激、欣赏、理解" }, // [10]
    { word: "apprehensive", phonetic: "/,æprı'hensiv/", meaning: "adj.忧虑的、不安的" }, // [10]
    { word: "approach", phonetic: "/ə'protʃ/", meaning: "v.接近、处理 n.接近、方法" }, // [10]
    { word: "appropriate", phonetic: "/ə'propriet/", meaning: "adj.适当的、合适的" }, // [10]
    { word: "approximate", phonetic: "/ə'praksımət/", meaning: "adj.近似的,大概的 v.接近" }, // [11]
    { word: "arbiter", phonetic: "/'arbıtə/", meaning: "n.仲裁者、主宰者" }, // [10]
    { word: "arbitrary", phonetic: "/'a:rbitreri/", meaning: "adj.任意的;武断的;专制的" }, // [11]
    { word: "archaeology", phonetic: "/ arki'a:lədzi/", meaning: "n.考古学" }, // [11]
    { word: "area", phonetic: "/'eriǝ/", meaning: "n.区域,地区;面积;范围" }, // [11]
    { word: "argue", phonetic: "/'a:rgju:/", meaning: "vi.争论,辩论;提出理由" }, // [11]
    { word: "arise", phonetic: "/ə'raız/", meaning: "vi.出现;上升;起立" }, // [11]
    { word: "arouse", phonetic: "/ə'rauz/", meaning: "v.引起、激发" }, // [10]
    { word: "array", phonetic: "/ə're/", meaning: "v/n.排列;大批,一系列" }, // [11]
    { word: "art", phonetic: "/a:rt/", meaning: "n.艺术,美术" }, // [11]
    { word: "artificial", phonetic: "/,artr'fıfl/", meaning: "adj.人造的、人工的" }, // [10]
    { word: "aspect", phonetic: "/'æspekt/", meaning: "n.方面" }, // [10]
    { word: "aspire", phonetic: "/ə'spaır/", meaning: "v.渴望、追求" }, // [10]
    { word: "assemble", phonetic: "/ə'semb(ə)l/", meaning: "v.(使)集合,(使)聚集;装配" }, // [12]
    { word: "assembly", phonetic: "/ə'sembli/", meaning: "n.集合、组装" }, // [10]
    { word: "assert", phonetic: "/ǝ's3 t/", meaning: "v.宣称、断言" }, // [10]
    { word: "assess", phonetic: "/ǝ'ses/", meaning: "v.评估、估算" }, // [10]
    { word: "asset", phonetic: "/'æset/", meaning: "n.资产" }, // [10]
    { word: "assign", phonetic: "/ə'sain/", meaning: "v.分配、布置" }, // [10]
    { word: "assimilate", phonetic: "/ə'sımǝlert/", meaning: "v.融入,同化;吸收" }, // [12]
    { word: "assimilation", phonetic: "/ə, sımə'lefən/", meaning: "n.同化" }, // [10]
    { word: "assist", phonetic: "/ə'sıst/", meaning: "v.帮助、协助" }, // [13]
    { word: "associate", phonetic: "/ə'soufiert/", meaning: "v.联想,联系;(使)关联" }, // [14]
    { word: "astronomy", phonetic: "/ə'stranəmi/", meaning: "n.天文学" }, // [13]
    { word: "atmosphere", phonetic: "/'ætməsfır/", meaning: "n.大气(层)、空气、气氛" }, // [13]
    { word: "attract", phonetic: "/ə'trækt/", meaning: "v.吸引" }, // [13]
    { word: "auction", phonetic: "/'ɔkfən/", meaning: "v/n.拍卖" }, // [13]
    { word: "authority", phonetic: "/ə'lərəti/", meaning: "n.权力、权威、官方" }, // [13]
    { word: "automate", phonetic: "/'ɔ:təmert/", meaning: "vt.使自动化,使自动操作" }, // [15]
    { word: "automated", phonetic: "/'ɔtə,metıd/", meaning: "adj.自动(化)的" }, // [13]
    { word: "avail", phonetic: "/ə'veil/", meaning: "v.有助于 n.效用,利益" }, // [15]
    { word: "available", phonetic: "/ə'veləbl/", meaning: "adj.可得到的、存在的" }, // [13]
    { word: "aware", phonetic: "/ǝ'wer/", meaning: "adj.意识到的;知道的" }, // [15]
    { word: "awkward", phonetic: "/'ɔkwə-d/", meaning: "adj.尴尬的" } ,// [13]
  { word: "benign", phonetic: "/br'naın/", meaning: "adj.良性的、无害的" },
    { word: "betray", phonetic: "/br'tre/", meaning: "v.背叛、揭露" },
    { word: "bias", phonetic: "/'barəs/", meaning: "n.偏见" },
    { word: "bid", phonetic: "/bıd/", meaning: "v/n.投标、出价" },
    { word: "bilingual", phonetic: "/'bar'lıngwəl/", meaning: "adj.双语的" },
    { word: "binary", phonetic: "/'baınəri, 'baıneri/", meaning: "adj.非黑即白的、二元的" },
    { word: "binding", phonetic: "/'baındıŋ/", meaning: "adj.有约束力的" },
    { word: "biographical", phonetic: "/,barǝ'græfıkl/", meaning: "adj.传记的" },
    { word: "board", phonetic: "/bord/", meaning: "n.委员会、董事会" },
    { word: "boom", phonetic: "/bu:m/", meaning: "v.迅速发展 n.繁荣" },
    { word: "bother", phonetic: "/'baðə/", meaning: "v/n.操心、麻烦" },
    { word: "boundary", phonetic: "/'baundri/", meaning: "n.界限、范围" },
    { word: "bribery", phonetic: "/'braıbəri/", meaning: "n.行贿、受贿" },
    { word: "brief", phonetic: "/brif/", meaning: "adj.简短的、简洁的 n.摘要、简报" },
    { word: "broaden", phonetic: "/'brodn/", meaning: "v.扩大、加宽" },
    { word: "broker", phonetic: "/'broka-/", meaning: "n.经纪人" },
    { word: "bubble", phonetic: "/'babl/", meaning: "v.冒泡 n.气泡、泡沫" },
    { word: "budget", phonetic: "/'badzit/", meaning: "v/n.预算" },
    { word: "bureaucratic", phonetic: "/,bjurə'krætık/", meaning: "adj.官僚主义的" },
    { word: "burst", phonetic: "/b3st/", meaning: "v/n.爆炸、爆发" },
    { word: "campaign", phonetic: "/kæm'pen/", meaning: "n.战役、运动、活动" },
    { word: "candidate", phonetic: "/'kændı,det/", meaning: "n.候选人" },
    { word: "capable", phonetic: "/'kepəbl/", meaning: "adj.有能力的" },
    { word: "capture", phonetic: "/'kæptso/", meaning: "v.捕捉、吸引 n.俘虏、战利品" },
    { word: "carve", phonetic: "/karv/", meaning: "v.分割、雕刻" },
    { word: "category", phonetic: "/'kætəgəri/", meaning: "n.种类、范畴" },
    { word: "cater", phonetic: "/'keta-/", meaning: "v.迎合、为......服务" },
    { word: "caution", phonetic: "/'kəfən/", meaning: "v.警告 n.小心、谨慎" },
    { word: "cavity", phonetic: "/'kævəti/", meaning: "n.腔、(牙齿的)龋洞" },
    { word: "charge", phonetic: "/tſard3/", meaning: "v.收费、指控 n.费用、控告" },
    { word: "charity", phonetic: "/'tfærəti/", meaning: "n.慈善(机构)" },
    { word: "chronic", phonetic: "/'kranık/", meaning: "adj.长期的、慢性的" },
    { word: "circuit", phonetic: "/'s3-kıt/", meaning: "v.环行 n.环行、电路" },
    { word: "civil", phonetic: "/'sıvl/", meaning: "adj.公民的、文明的" },
    { word: "claim", phonetic: "/klem/", meaning: "v/n.声称、要求、索赔" },
    { word: "clarity", phonetic: "/'klærəti/", meaning: "n.清晰" },
    { word: "client", phonetic: "/'klaıənt/", meaning: "n.客户、顾客" },
    { word: "cloak", phonetic: "/klok/", meaning: "v.遮盖、掩饰 n.斗篷" },
    { word: "clue", phonetic: "/klo/", meaning: "n.提示、线索" },
    { word: "clumsy", phonetic: "/'klamzi/", meaning: "adj.笨拙的、不灵活的" },
    { word: "coalition", phonetic: "/kovǝ'lıſn/", meaning: "n.联合、联盟" },
    { word: "cognitive", phonetic: "/'kagnǝtıv/", meaning: "adj.认知的" },
    { word: "coherent", phonetic: "/ko'hırənt/", meaning: "adj.连贯的、一致的、粘在一起的" },
    { word: "coincidence", phonetic: "/ko'ınsıdəns/", meaning: "n.巧合" },
    { word: "collaborative", phonetic: "/kə'læbəretıv/", meaning: "adj.合作的、协作的" },
    { word: "collapse", phonetic: "/kə'læps/", meaning: "v/n.倒塌、瓦解" },
    { word: "collect", phonetic: "/kə'lekt/", meaning: "v.收集、采集" },
    { word: "combat", phonetic: "/'kambæt/", meaning: "adj.战斗的 v/n.战斗、斗争" },
    { word: "command", phonetic: "/kə'mænd/", meaning: "v/n.命令、控制、掌握" },
    { word: "commemorate", phonetic: "/kə'memǝret/", meaning: "v.纪念" },
    { word: "commercial", phonetic: "/kə'mə fəl/", meaning: "adj.商业的、商务的" },
    { word: "commit", phonetic: "/kə'mıt/", meaning: "v.进行、实施" },
    { word: "commodity", phonetic: "/kə'madəti/", meaning: "n.商品" },
    { word: "community", phonetic: "/kə'mjunətı/", meaning: "n.社群、(学术)界" },
    { word: "compact", phonetic: "/'kampækt/", meaning: "n.合同、契约" },
    { word: "compare", phonetic: "/kəm'per/", meaning: "v.比较、相比" },
    { word: "compelling", phonetic: "/kəm'pɛlıŋ/", meaning: "adj.强制的、令人信服的" },
    { word: "compensate", phonetic: "/'kampenset/", meaning: "v.补偿、赔偿、弥补、抵消" },
    { word: "competent", phonetic: "/'kampıtənt/", meaning: "adj.有能力的、能胜任的" },
    { word: "concept", phonetic: "/'kansept/", meaning: "n.概念、观念" },
    { word: "concession", phonetic: "/kən'sɛfən/", meaning: "n.妥协、让步" },
    { word: "conclude", phonetic: "/kən'klud/", meaning: "v.结束、推断、做出结论" },
    { word: "concrete", phonetic: "/'kankrit/", meaning: "n.混凝土 adj.具体的、明确的" },
    { word: "condemn", phonetic: "/kən'dem/", meaning: "v.谴责、责备" },
    { word: "conduct", phonetic: "/kən'dakt/", meaning: "v.实施、管理、指挥 n.行为" },
    { word: "confer", phonetic: "/kən'f3/", meaning: "v.赋予、协商" },
    { word: "confident", phonetic: "/'kanfıdənt/", meaning: "adj.自信的、有信心的" },
    { word: "confine", phonetic: "/kən'faın/", meaning: "v.限制、约束 n.限制、界限" },
    { word: "confirm", phonetic: "/kən'f3-m/", meaning: "v.确认、确定" },
    { word: "conflict", phonetic: "/'kanflıkt/", meaning: "v.与......相冲突 n.冲突、矛盾" },
    { word: "confront", phonetic: "/kən'front/", meaning: "v.遭遇、面对" },
    { word: "confuse", phonetic: "/kən'fjuz/", meaning: "v.迷惑、使困惑" },
    { word: "conjunction", phonetic: "/kən'dzaŋksən/", meaning: "n.结合、同时发生" },
    { word: "conquer", phonetic: "/'kanko/", meaning: "v.征服、克服" },
    { word: "consequence", phonetic: "/'kansəkwens/", meaning: "n.后果" },
    { word: "conservative", phonetic: "/kən'səvətiv/", meaning: "adj.保守的 n.保守派" },
    { word: "consistent", phonetic: "/kən'sıstənt/", meaning: "adj.一致的、相符的" },
    { word: "consolidation", phonetic: "/kən,salə'defən/", meaning: "n.合并" },
    { word: "constant", phonetic: "/'kanstənt/", meaning: "adj.不变的、经常的" },
    { word: "constitute", phonetic: "/'kanstǝtut/", meaning: "v.组成、构成" },
    { word: "constrain", phonetic: "/kən'stren/", meaning: "v.限制、约束" },
    { word: "construction", phonetic: "/kən'strakfən/", meaning: "n.建立、建造、建筑(物)" },
    { word: "consume", phonetic: "/kən'sum/", meaning: "v.消费、消耗" },
    { word: "contempt", phonetic: "/kən'tempt/", meaning: "n.轻蔑、蔑视" },
    { word: "content", phonetic: "/'kantent/", meaning: "adj.满意的 n.内容" },
    { word: "contest", phonetic: "/kən'test/", meaning: "v/n.竞争、争论" },
    { word: "contract", phonetic: "/'kantrækt/", meaning: "n.合约、合同" },
    { word: "contradictory", phonetic: "/,kantrə'dıktəri/", meaning: "adj.矛盾的" },
    { word: "contrary", phonetic: "/'kantreri/", meaning: "adj/adv.相反的/地 n.相反" },
    { word: "contrast", phonetic: "/'kantræst/", meaning: "v/n.对比、对照" },
    { word: "contribute", phonetic: "/kən'trıbjut/", meaning: "v.贡献、导致" },
    { word: "controversial", phonetic: "/,kantrǝ'vəl/", meaning: "adj.有争议的" },
    { word: "conventional", phonetic: "/kən'venſənl/", meaning: "adj.传统的、常规的" },
    { word: "converge", phonetic: "/kən'v3d3/", meaning: "v.集中、达成一致" },
    { word: "convert", phonetic: "/kən'vat/", meaning: "v.转变、转化" },
    { word: "convey", phonetic: "/kən've/", meaning: "v.运输、表达" },
    { word: "conviction", phonetic: "/kən'vıkŞən/", meaning: "n.判决、定罪" },
    { word: "convincing", phonetic: "/kən'vınsıŋ/", meaning: "adj.有说服力的" },
    { word: "cooperate", phonetic: "/kov'a:pǝreit/", meaning: "v.配合、合作" },
    { word: "coordination", phonetic: "/ko,ordr'neſən/", meaning: "n.协调、协作" },
    { word: "core", phonetic: "/kor/", meaning: "n.核心、要点" },
    { word: "corporate", phonetic: "/'kɔ:rpərət/", meaning: "adj.公司的、企业的" },
    { word: "correct", phonetic: "/kə'rekt/", meaning: "adj.正确的" },
    { word: "correlate", phonetic: "/'kərəlet/", meaning: "v.使相互关联" },
    { word: "correspond", phonetic: "/,kərə'spand/", meaning: "v.符合、与.....一致" },
    { word: "corruption", phonetic: "/kə'rapsən/", meaning: "n.贪污、腐败" },
    { word: "counterbalance", phonetic: "/,kauntə-'bæləns/", meaning: "v.抵消、使平衡" },
    { word: "counterpart", phonetic: "/'kaunto-part/", meaning: "n.极其相似的人或物、对比物" },
    { word: "courageous", phonetic: "/kə'redzəs/", meaning: "adj.勇敢的、大胆的" },
    { word: "craft", phonetic: "/kræft/", meaning: "v.精心制作 n.手艺、工艺" },
    { word: "crash", phonetic: "/kræf/", meaning: "v/n.撞击、坠落、崩溃" },
    { word: "credit", phonetic: "/'kredit/", meaning: "v.信任、认可 n.学分" },
  / --- 请保留之前 A、B、C 开头的单词 ---
    
    { word: "creep", phonetic: "/krip/", meaning: "v.爬行、悄然而至" },
    { word: "crisis", phonetic: "/'kraısıs/", meaning: "n.危机、关键时刻" },
    { word: "critical", phonetic: "/'krıtıkl/", meaning: "adj.批判(性)的、关键的、临界的" },
    { word: "crucial", phonetic: "/'krufəl/", meaning: "adj.至关重要的" },
    { word: "cue", phonetic: "/kju/", meaning: "n.线索、提示" },
    { word: "cultivate", phonetic: "/'kaltivet/", meaning: "v.种植、培养" },
    { word: "cunning", phonetic: "/'kʌnıŋ/", meaning: "adj.巧妙的、可爱的、狡猾的" },
    { word: "curb", phonetic: "/k3b/", meaning: "v/n.控制、限制" },
    { word: "cure", phonetic: "/kjor/", meaning: "v.治疗、治愈 n.治疗、疗法" },
    { word: "curiosity", phonetic: "/,kjorı'asəti/", meaning: "n.好奇心" },
    { word: "current", phonetic: "/'kar(ə)nt/", meaning: "adj.当前的、流行的" },
    { word: "curriculum", phonetic: "/kə'rıkjələm/", meaning: "n.(学校等的)全部课程" },
    { word: "cursory", phonetic: "/'kə:səri/", meaning: "adj.粗略的、草率的、匆忙的" },
    
    // --- 字母 D 开头 ---
    { word: "dampen", phonetic: "/'dæmpən/", meaning: "v.使沮丧" },
    { word: "dawn", phonetic: "/don/", meaning: "v.破晓、出现 n.黎明、开端" },
    { word: "dearth", phonetic: "/də:θ/", meaning: "n.缺乏、不足" },
    { word: "debate", phonetic: "/dr'bet/", meaning: "v/n.争论、辩论" },
    { word: "deceptive", phonetic: "/dr'sɛptiv/", meaning: "adj.骗人的、虚伪的" },
    { word: "declaration", phonetic: "/,deklə'reıʃən/", meaning: "n.申明、宣称" },
    { word: "decline", phonetic: "/dı'klaın/", meaning: "v.下降、衰退" },
    { word: "deduce", phonetic: "/dr'djus/", meaning: "v.推理、推断" },
    { word: "deem", phonetic: "/dim/", meaning: "v.认为、视作" },
    { word: "defend", phonetic: "/dr'fend/", meaning: "v.保护、为......辩护" },
    { word: "defer", phonetic: "/dr'f3/", meaning: "v.延期、延迟" },
    { word: "deficiency", phonetic: "/dr'fıfnsi/", meaning: "n.缺点、缺乏" },
    { word: "define", phonetic: "/dr'fain/", meaning: "v.定义、(使)明确" },
    { word: "deliberate", phonetic: "/dılıbərət/", meaning: "v.仔细考虑 adj.刻意的、故意的" },
    { word: "delicate", phonetic: "/'delıkıt/", meaning: "adj.精致的、微妙的" },
    { word: "deliver", phonetic: "/dı'lıvə/", meaning: "v.发表(演讲)、递送" },
    { word: "delusion", phonetic: "/dı'luzn/", meaning: "n.错觉、妄想" },
    { word: "democratic", phonetic: "/'demə'krætık/", meaning: "adj.民主的" },
    { word: "demographic", phonetic: "/,demə'græfık/", meaning: "adj.人口学的 n.人口统计数据" },
    { word: "dense", phonetic: "/dens/", meaning: "adj.浓密的、稠密的" },
    { word: "deny", phonetic: "/dı'nai/", meaning: "v.拒绝、否认" },
    { word: "depart", phonetic: "/dr'part/", meaning: "v.离开、出发" },
    { word: "depict", phonetic: "/dr'pıkt/", meaning: "v.描述、描绘" },
    { word: "depression", phonetic: "/dr'prefǝn/", meaning: "n.沮丧、抑郁、(经济)萧条" },
    { word: "deprive", phonetic: "/dr'praiv/", meaning: "v.剥夺、使丧失" },
    { word: "derive", phonetic: "/dr'raiv/", meaning: "v.来自、源于" },
    { word: "descend", phonetic: "/dr'send/", meaning: "v.下降、遗传" },
    { word: "describe", phonetic: "/dr'skraıb/", meaning: "v.描述、形容" },
    { word: "deserve", phonetic: "/dı'z3v/", meaning: "v.值得、应得" },
    { word: "designate", phonetic: "/'dezignet/", meaning: "v.把......命名为;把......定义为" },
    { word: "desire", phonetic: "/dı'zaiə/", meaning: "v.渴望、想要 n.欲望、心愿" },
    { word: "desperate", phonetic: "/'despərət/", meaning: "adj.令人绝望的、不顾一切的" },
    { word: "deteriorate", phonetic: "/dı'tırıǝret/", meaning: "v.恶化" },
    { word: "determine", phonetic: "/dr't3-min/", meaning: "v.决定、下定决心" },
    { word: "detrimental", phonetic: "/detri'mentl/", meaning: "adj.有害的、不利的" },
    { word: "devastating", phonetic: "/'devəsteitiŋ/", meaning: "adj.毁灭性的、破坏性极强的" },
    { word: "devise", phonetic: "/dı'vaiz/", meaning: "v.设计、发明" },
    { word: "devote", phonetic: "/dı'voʊt/", meaning: "v.献身、致力于" },
    { word: "devoted", phonetic: "/dı'votid/", meaning: "adj.忠实的、热衷于......的" },
    { word: "differentiate", phonetic: "/,dıfə'renfiet/", meaning: "v.区分、区别" },
    { word: "diffuse", phonetic: "/dr'fjus/", meaning: "v.传播、缓解" },
    { word: "disaster", phonetic: "/dı'zæstə/", meaning: "n.灾难" },
    { word: "discipline", phonetic: "/'dısəplın/", meaning: "n.纪律、原则" },
    { word: "disclose", phonetic: "/dıs'kloz/", meaning: "v.揭露、公开" },
    { word: "disconcerting", phonetic: "/dıskən's3:rtıŋ/", meaning: "adj.焦虑的、不安的" },
    { word: "discover", phonetic: "/dr'skava/", meaning: "v.发现、发觉" },
    { word: "discrimination", phonetic: "/dı,skrımı'nefən/", meaning: "n.歧视、区别对待" },
    { word: "disgrace", phonetic: "/dıs'gres/", meaning: "v.使丢脸、使蒙羞 n.耻辱" },
    { word: "disguise", phonetic: "/dıs'gaız/", meaning: "v/n.掩饰、伪装" },
    { word: "disintegrate", phonetic: "/dıs'ıntıgret/", meaning: "v.分解、衰退" },
    { word: "dismiss", phonetic: "/dıs'mıs/", meaning: "v.解散、解雇、排除" },
    { word: "disorder", phonetic: "/dıs'ərdə/", meaning: "v.扰乱 n.混乱、病症" },
    { word: "display", phonetic: "/dr'sple/", meaning: "v/n.展示、显示、表现" },
    { word: "disposable", phonetic: "/dr'spozəbl/", meaning: "adj.一次性的、可任意处理的" },
    { word: "disproportionately", phonetic: "/,disprə'pɔ:sənitli/", meaning: "adv.不成比例地" },
    { word: "dispute", phonetic: "/'dis'pjut/", meaning: "v/n.反对、争论" },
    { word: "disruptive", phonetic: "/dis'raptiv/", meaning: "adj.破坏(性)的、颠覆(性)的" },
    { word: "distort", phonetic: "/dr'stort/", meaning: "v.歪曲、扭曲" },
    { word: "distraction", phonetic: "/dr'strækfən/", meaning: "n.分心、分神" },
    { word: "distressed", phonetic: "/dr'strest/", meaning: "adj.烦恼的、难过的" },
    { word: "distribute", phonetic: "/dr'stribjut/", meaning: "v.分发、分配" },
    { word: "district", phonetic: "/'dıstrıkt/", meaning: "n.区域、地区" },
    { word: "disturb", phonetic: "/dr'st3b/", meaning: "v.打搅、使混乱" },
    { word: "diverse", phonetic: "/dar'v3-s/", meaning: "adj.不同的、多样的" },
    { word: "divisive", phonetic: "/di'vaisiv/", meaning: "adj.分裂的、有分歧的" },
    { word: "domestic", phonetic: "/də'mestık/", meaning: "adj.家庭的、国内的" },
    { word: "dominate", phonetic: "/'damınet/", meaning: "v.统治、主导" },
    { word: "donate", phonetic: "/'donet/", meaning: "v.捐献、捐赠" },
    { word: "doom", phonetic: "/dom/", meaning: "n.厄运、灾难" },
    { word: "dormant", phonetic: "/'dərmənt/", meaning: "adj.休眠的、静止的" },
    { word: "dramatic", phonetic: "/drə'mætık/", meaning: "adj.戏剧(性)的、剧烈的" },
    { word: "drastic", phonetic: "/'dræstık/", meaning: "adj.激烈的、剧烈的" },
    { word: "dreadful", phonetic: "/'dredfǝl/", meaning: "adj.可怕的、糟糕的" },
    { word: "drought", phonetic: "/draut/", meaning: "n.干旱、旱灾" },
    { word: "duplication", phonetic: "/,djuplı'kesən/", meaning: "n.重复、复制、副本" },
    { word: "durable", phonetic: "/'durəbl/", meaning: "adj.持续的、持久的、耐用的" },
    { word: "dynamic", phonetic: "/dar'næmık/", meaning: "adj.动力(学)的、动态的 n.动力" },
    
    // --- 字母 E 开头 (部分) ---
    { word: "economic", phonetic: "/ikə'namık/", meaning: "adj.经济(学)的" },
    { word: "effective", phonetic: "/r'fektiv/", meaning: "adj.有效的" },
    { word: "efficient", phonetic: "/r'fifnt/", meaning: "adj.有效率的" },
    { word: "effort", phonetic: "/'efǝrt/", meaning: "n.努力、尝试" },
    { word: "elaborate", phonetic: "/r'læbǝret/", meaning: "v.精心准备 adj.精心的、详尽的" },
    { word: "elect", phonetic: "/r'lekt/", meaning: "v.推选、选举" },
    { word: "elegant", phonetic: "/'eləgənt/", meaning: "adj.优美的、优雅的" },
    { word: "element", phonetic: "/'eləmənt/", meaning: "n.元素、要素、成分" },
    { word: "elevate", phonetic: "/'elivet/", meaning: "v.提高、提升" },
    { word: "eligible", phonetic: "/'elıdzəbl/", meaning: "adj.合格的、有资格的" },
    { word: "eliminate", phonetic: "/r'lımınet/", meaning: "v.消除、排除" },
    { word: "elite", phonetic: "/r'li:t/", meaning: "n.精英" },
    { word: "embarrassing", phonetic: "/ım'bærəsıŋ/", meaning: "adj.令人尴尬的" },
    { word: "embrace", phonetic: "/Im'bres/", meaning: "v/n.拥抱、接受" },
    { word: "emerge", phonetic: "/1'm3-d3/", meaning: "v.出现、显现" },
    { word: "emigrate", phonetic: "/'emigret/", meaning: "v.移民(出),离开" },
    { word: "emission", phonetic: "/I'mısən/", meaning: "n.排放(量)" },
    { word: "emotional", phonetic: "/r'mofənl/", meaning: "adj.情绪的、情感的" },
    { word: "emphasize", phonetic: "/'emfəsaız/", meaning: "v.强调、重视" },
    { word: "empower", phonetic: "/im'pavo/", meaning: "v.授权、允许" },
      // --- 字母 E 继续 ---
    { word: "encode", phonetic: "/in'kod/", meaning: "v.编码" },
    { word: "encounter", phonetic: "/in'kauntə/", meaning: "v/n.遭遇、对抗" },
    { word: "endeavor", phonetic: "/in'devə-/", meaning: "v/n.努力、尝试" },
    { word: "endure", phonetic: "/in'dor/", meaning: "v.忍受、延续" },
    { word: "engage", phonetic: "/in'ged3/", meaning: "v.从事、参与" },
    { word: "enhance", phonetic: "/m'hæns/", meaning: "v.提高、增加、加强" },
    { word: "enlarge", phonetic: "/in'lard3/", meaning: "v.扩大、放大" },
    { word: "enormous", phonetic: "/i'nərməs/", meaning: "adj.巨大的" },
    { word: "enrage", phonetic: "/in'reidz/", meaning: "v.激怒" },
    { word: "ensure", phonetic: "/in'ſor/", meaning: "v.确保、保证" },
    { word: "entail", phonetic: "/In'tel/", meaning: "v.需要" },
    { word: "entertainment", phonetic: "/entǝr'teinmənt/", meaning: "n.娱乐,消遣" },
    { word: "enthusiasm", phonetic: "/ın'θuzıæzəm/", meaning: "n.热情" },
    { word: "envision", phonetic: "/In'vızn/", meaning: "v.想象、构想" },
    { word: "epidemic", phonetic: "/,epr'demik/", meaning: "adj.传染性的、流行的 n.传染病、流行病" },
    { word: "equality", phonetic: "/r'kwaləti/", meaning: "n.公平、平等" },
    { word: "equivalent", phonetic: "/i'kwıvələnt/", meaning: "adj.等价的、相当于 n.等价物" },
    { word: "essential", phonetic: "/r'senfl/", meaning: "adj.本质的、必要的 n.要素、必需品" },
    { word: "establish", phonetic: "/i'stæblis/", meaning: "v.创立、建立" },
    { word: "esteem", phonetic: "/r'stim/", meaning: "v/n.尊敬、尊重" },
    { word: "estimate", phonetic: "/'estǝ,met/", meaning: "v/n.评估、估价" },
    { word: "ethical", phonetic: "/'εθικ1/", meaning: "adj.伦理的、道德的" },
    { word: "evade", phonetic: "/I'ved/", meaning: "v.使...感到困难、逃避" },
    { word: "evaluate", phonetic: "/I'vælju'et/", meaning: "v.评价、评估" },
    { word: "evaporate", phonetic: "/i'væpǝreit/", meaning: "v.蒸发、消失" },
    { word: "eventually", phonetic: "/I'ventfuǝli/", meaning: "adv.最终、终于" },
    { word: "evidence", phonetic: "/'evıdəns/", meaning: "n.证据、证明" },
    { word: "evolve", phonetic: "/I'valv/", meaning: "v.发展、进化" },
    { word: "exaggerate", phonetic: "/Ig'zædzəret/", meaning: "v.夸大、夸张" },
    { word: "excellent", phonetic: "/'ɛksələnt/", meaning: "adj.优秀的、很好的" },
    { word: "exception", phonetic: "/ık'sɛpsən/", meaning: "n.例外" },
    { word: "excessive", phonetic: "/ik'sesiv/", meaning: "adj.过度的、过量的" },
    { word: "exclusive", phonetic: "/ık'sklusiv/", meaning: "adj.排他的、专有的" },
    { word: "executive", phonetic: "/ig'zekjǝtıv/", meaning: "adj.执行的、行政的 n.执行者、经理" },
    { word: "exert", phonetic: "/1g'z3-t/", meaning: "v.施加、发挥" },
    { word: "exhaust", phonetic: "/Ig'zɔst/", meaning: "v.排出、耗尽、使精疲力尽" },
    { word: "exhibit", phonetic: "/1g'zıbıt/", meaning: "v.显示、表现出、展览" },
    { word: "expand", phonetic: "/ık'spænd/", meaning: "v.扩大、扩展" },
    { word: "expensive", phonetic: "/ık'spensiv/", meaning: "adj.昂贵的、奢侈的" },
    { word: "expire", phonetic: "/ık'spaiə/", meaning: "v.到期、终止" },
    { word: "explicit", phonetic: "/ık'splısıt/", meaning: "adj.清楚的、明确的" },
    { word: "expose", phonetic: "/ik'spoz/", meaning: "v.面临、遭受、(使)暴露、(使)曝光" },
    { word: "express", phonetic: "/ık'spres/", meaning: "v.表露、表达" },
    { word: "extend", phonetic: "/ık'stend/", meaning: "v.延长、延期" },
    { word: "external", phonetic: "/1k'st3-nl/", meaning: "adj.外部的、表面的" },
    { word: "extinguish", phonetic: "/ık'stingwi∫/", meaning: "v.使熄灭、使破灭" },
    { word: "extract", phonetic: "/'ekstrækt/", meaning: "v.提炼、提取、取出、拔出" },
    { word: "extraordinarily", phonetic: "/ık'strədın(ə)rəlı/", meaning: "adv.极度地" },

    // --- 字母 F 开头 ---
    { word: "fabric", phonetic: "/'fæbrık/", meaning: "n.织物、结构" },
    { word: "facilitate", phonetic: "/fə'sılə'tet/", meaning: "v.促进、有助于" },
    { word: "fade", phonetic: "/fed/", meaning: "v.褪色、变弱、逐渐消失" },
    { word: "faint", phonetic: "/fent/", meaning: "adj.微弱的、模糊的、昏倒" },
    { word: "fascinate", phonetic: "/'fæsə'net/", meaning: "v.入迷、使着迷" },
    { word: "fatal", phonetic: "/'fetl/", meaning: "adj.致命的、重大的" },
    { word: "favor", phonetic: "/'feva/", meaning: "v/n.喜爱、帮助" },
    { word: "feverish", phonetic: "/'fivərıʃ/", meaning: "adj.发烧的、发热的、狂热的" },
    { word: "fiction", phonetic: "/'fiksən/", meaning: "n.小说" },
    { word: "fierce", phonetic: "/firs/", meaning: "adj.凶猛的、激烈的" },
    { word: "figure", phonetic: "/'fıgja-/", meaning: "v.计算 n.数字、图表、人物" },
    { word: "financial", phonetic: "/far'nænsǝl/", meaning: "adj.金融的、财务的" },
    { word: "finite", phonetic: "/'fainart/", meaning: "adj.有限的" },
    { word: "flaw", phonetic: "/flo/", meaning: "n.缺陷、瑕疵、裂缝" },
    { word: "flexibility", phonetic: "/,fleksə'bıləti/", meaning: "n.弹性、灵活性" },
    { word: "flourish", phonetic: "/'fl3:rıʃ/", meaning: "v/n.繁荣、兴旺" },
    { word: "formal", phonetic: "/'forml/", meaning: "adj.正式的、正规的" },
    { word: "foster", phonetic: "/'fosta-/", meaning: "v.促进、助长" },
    { word: "foundation", phonetic: "/faun'desən/", meaning: "n.创立、根据、基础、基金(会)" },
    { word: "fraction", phonetic: "/'frækfən/", meaning: "n.(小)部分、少量" },
    { word: "fragile", phonetic: "/'frædzəl/", meaning: "adj.脆弱的、易碎的" },
    { word: "frame", phonetic: "/frem/", meaning: "n.框架、体系、(人或动物的)躯体" },
    { word: "freeze", phonetic: "/friz/", meaning: "v.冻结" },
    { word: "frugal", phonetic: "/'frugl/", meaning: "adj.朴素的、节俭的" },
    { word: "frustrate", phonetic: "/'frastret/", meaning: "v.挫败、(使)受挫" },
    { word: "fulfill", phonetic: "/ful'fil/", meaning: "v.完成、实现" },
    { word: "function", phonetic: "/'fʌŋksən/", meaning: "v.运行、起作用 n.功能" },
    { word: "fund", phonetic: "/fand/", meaning: "v.投资、资助 n.资金、基金" },
    { word: "fuse", phonetic: "/fjuz/", meaning: "v.融入、融合" },

    // --- 字母 G 开头 ---
    { word: "garment", phonetic: "/'garmənt/", meaning: "n.衣服、服装" },
    { word: "generate", phonetic: "/'dzenǝret/", meaning: "v.产生、引起" },
    { word: "generous", phonetic: "/'dzenǝrǝs/", meaning: "adj.慷慨的、大方的、大量的" },
    { word: "genetic", phonetic: "/dzə'nɛtık/", meaning: "adj.基因的、遗传的" },
    { word: "genius", phonetic: "/'dzinjəs/", meaning: "n.天才、天赋" },
    { word: "genuinely", phonetic: "/'dzenjuinli/", meaning: "adv.真诚地、诚实地" },
    { word: "giant", phonetic: "/'dzaıənt/", meaning: "adj.巨大的" },
    { word: "glamorous", phonetic: "/'glæmərəs/", meaning: "adj.迷人的、富有魅力的" },
    { word: "gloom", phonetic: "/glum/", meaning: "n.阴暗、忧郁" },
    { word: "glory", phonetic: "/'gləri/", meaning: "n.荣耀、辉煌" },
    { word: "grant", phonetic: "/grænt/", meaning: "v.授予、允许" },
    { word: "grasp", phonetic: "/græsp/", meaning: "v/n.抓住、理解" },
    { word: "guarantee", phonetic: "/,gærǝn'ti/", meaning: "v/n.保证、担保" },
    { word: "guidance", phonetic: "/'gaıdns/", meaning: "n.指导、引导" },
    { word: "guilty", phonetic: "/'gilti/", meaning: "adj.内疚的、有罪的" },

    // --- 字母 H 开头 ---
    { word: "handicap", phonetic: "/'hændı,kæp/", meaning: "v.妨碍、使残疾" },
    { word: "harassment", phonetic: "/hə'ræsmənt/", meaning: "n.骚扰、困扰" },
    { word: "hardware", phonetic: "/'hard, wer/", meaning: "n.硬件、五金器具" },
    { word: "harmony", phonetic: "/'harməni/", meaning: "n.和谐、融洽" },
    { word: "harsh", phonetic: "/hars/", meaning: "adj.严厉的、恶劣的" },
    { word: "harvest", phonetic: "/'harvest/", meaning: "v/n.收获、收割" },
    { word: "heal", phonetic: "/hil/", meaning: "v.治愈、痊愈" },
    { word: "hesitate", phonetic: "/'heza,tet/", meaning: "v.犹豫、踌躇" },
    { word: "highlight", phonetic: "/'hailart/", meaning: "v.强调、突出" },
    { word: "hinder", phonetic: "/'hindǝ/", meaning: "v.阻碍、妨碍" },
    { word: "hint", phonetic: "/hint/", meaning: "v/n.暗示、提示" },
    { word: "hostile", phonetic: "/'hastl/", meaning: "adj.敌对的、不友善的" },
    { word: "household", phonetic: "/'haushold/", meaning: "n.家庭、一家人" },
    { word: "hypothesis", phonetic: "/har'paθasis/", meaning: "n.假设、假说" },

    // --- 字母 I 开头 (部分) ---
    { word: "identical", phonetic: "/ar'dentıkl/", meaning: "adj.相同的、同一的" },
    { word: "identify", phonetic: "/ar'dentifar/", meaning: "v.识别、认出" },
    { word: "ideology", phonetic: "/,aıdı'alǝdzı/", meaning: "n.意识形态、思想体系" },
    { word: "ignorance", phonetic: "/'ıgnərəns/", meaning: "n.无知、愚昧" },
    { word: "illegal", phonetic: "/1'ligl/", meaning: "adj.非法的、违法的" },
    { word: "illiterate", phonetic: "/1'litǝrit/", meaning: "adj.文盲的、未受教育的" },
    { word: "illuminate", phonetic: "/I'lumǝ,net/", meaning: "v.阐明、解释、照亮" },
    { word: "illusion", phonetic: "/I'luzǝn/", meaning: "n.幻觉、错觉" },
    { word: "illustrate", phonetic: "/'ılǝ,stret/", meaning: "v.说明、阐明" },
    { word: "imitate", phonetic: "/'ımǝ,tet/", meaning: "v.模仿、仿效" },
    { word: "immune", phonetic: "/I'mjun/", meaning: "adj.免疫的、免除的" },
    { word: "implement", phonetic: "/'ımpləmənt/", meaning: "v.实施、执行" },
    { word: "implication", phonetic: "/'ımplı'kesən/", meaning: "n.含义、暗示" },
    { word: "impose", phonetic: "/Im'poz/", meaning: "v.把......强加于、使承受" },
    { word: "impoverished", phonetic: "/ım'pavərıst/", meaning: "adj.贫困的" },
    { word: "impressive", phonetic: "/Im'presív/", meaning: "adj.令人印象深刻的、很好的" },
    { word: "impulse", phonetic: "/'impals/", meaning: "n.冲动、心血来潮" },
    { word: "inability", phonetic: "/,ınə'bıləti/", meaning: "n.无能为力" },
    { word: "incentive", phonetic: "/in'sentiv/", meaning: "adj.激励的、刺激的 n.激励、刺激" },
    { word: "incite", phonetic: "/In'sait/", meaning: "v.鼓动、煽动" },
    { word: "incline", phonetic: "/In'klaın/", meaning: "v.倾斜、倾向于" },
    { word: "include", phonetic: "/in'klud/", meaning: "v.包含、包括" },
    { word: "incomplete", phonetic: "/'ınkəm'plit/", meaning: "adj.不完整的、不充分的" },
    { word: "independent", phonetic: "/'ındı'pendənt/", meaning: "adj.独立的、自主的" },
    { word: "indicate", phonetic: "/'ındıket/", meaning: "v.指出、表明" },
      // --- 字母 I 剩余部分 ---
    { word: "instruct", phonetic: "/in'strakt/", meaning: "v.指导、命令" },
    { word: "insure", phonetic: "/in'for/", meaning: "v.确保、保障" },
    { word: "intangible", phonetic: "/ın'tændzəbl/", meaning: "adj.无形的、触摸不到的" },
    { word: "integrity", phonetic: "/ım'tegrəti/", meaning: "n.完整、诚信、正直" },
    { word: "intellectual", phonetic: "/,intə'lektfuəl/", meaning: "adj.学术的、知识的 n.知识分子" },
    { word: "intelligence", phonetic: "/in'tɛlıdzəns/", meaning: "n.智力、智能" },
    { word: "intend", phonetic: "/In'tend/", meaning: "v.打算、想要" },
    { word: "intense", phonetic: "/In'tens/", meaning: "adj.紧张的、强烈的" },
    { word: "interact", phonetic: "/,intə 'ækt/", meaning: "v.相互影响、互动" },
    { word: "interpersonal", phonetic: "/'into'p3-snl/", meaning: "adj.人际的、人与人之间的" },
    { word: "interpretation", phonetic: "/In'ts-prı'tesən/", meaning: "n.翻译、解释" },
    { word: "interrupt", phonetic: "/'intǝ'rapt/", meaning: "v.中断、打扰" },
    { word: "intervention", phonetic: "/,intə 'vensən/", meaning: "n.干预、介入" },
    { word: "intimate", phonetic: "/'ıntəmıt/", meaning: "adj.亲密的、私密的" },
    { word: "intricate", phonetic: "/'intrəkət/", meaning: "adj.错综复杂的" },
    { word: "intrude", phonetic: "/in'trod/", meaning: "v.侵扰、侵犯" },
    { word: "intuitive", phonetic: "/In'tuitiv/", meaning: "adj.本能的、直觉的" },
    { word: "invert", phonetic: "/'Inv3t/", meaning: "v.使颠覆、使反转" },
    { word: "invest", phonetic: "/In'vest/", meaning: "v.投资" },
    { word: "investigation", phonetic: "/ın, vestr'geſən/", meaning: "n.调查、研究" },
    { word: "involve", phonetic: "/in'valv/", meaning: "v.包括、参与" },
    { word: "ironic", phonetic: "/ar'ranık/", meaning: "adj.讽刺的" },
    { word: "isolate", phonetic: "/'arslet/", meaning: "v.(使)孤立、(使)免于" },
    { word: "issue", phonetic: "/'ifu/", meaning: "v.发布、发行 n.问题、发行物" },

    // --- 字母 J 开头 ---
    { word: "joint", phonetic: "/dzəınt/", meaning: "adj.联合的、共同的" },
    { word: "journal", phonetic: "/'d33-nl/", meaning: "n.日报、杂志、期刊" },
    { word: "jury", phonetic: "/'dzuri/", meaning: "n.陪审团、评委会" },
    { word: "justice", phonetic: "/'dZASTIS/", meaning: "n.法官、公正" },

    // --- 字母 L 开头 ---
    { word: "lag", phonetic: "/læg/", meaning: "v/n.落后、滞后" },
    { word: "lame", phonetic: "/lem/", meaning: "adj.瘸的、蹩脚的" },
    { word: "launch", phonetic: "/lontſ/", meaning: "v.发起、推出(新产品)" },
    { word: "leakage", phonetic: "/'likıd3/", meaning: "n.泄露" },
    { word: "lean", phonetic: "/lin/", meaning: "v.倾斜、倚靠 adj.瘦的、贫乏的" },
    { word: "legacy", phonetic: "/'legəsi/", meaning: "n.遗产、传统" },
    { word: "legal", phonetic: "/'ligl/", meaning: "adj.法律的、合法的" },
    { word: "legitimate", phonetic: "/lə'dzıtəmit/", meaning: "adj.合法的、合理的" },
    { word: "leisure", phonetic: "/'lizo/", meaning: "adj.空闲的、休闲的 n.空闲、休闲" },
    { word: "liberal", phonetic: "/'lıbərəl/", meaning: "adj.自由(主义)的、开明的 n.自由主义者" },
    { word: "lineage", phonetic: "/'lınııd3/", meaning: "n.血统、谱系" },
    { word: "literate", phonetic: "/'lıtərət/", meaning: "adj.有读写能力的、精通的" },
    { word: "lobby", phonetic: "/'labi/", meaning: "v.游说 n.游说团体、大厅" },
    { word: "locate", phonetic: "/'lo ket/", meaning: "v.定位、位于" },
    { word: "lure", phonetic: "/lor/", meaning: "v/n.引诱、诱惑" },
    { word: "luxury", phonetic: "/'lakfəri/", meaning: "adj.奢侈的 n.奢侈(品)" },

    // --- 字母 M 开头 ---
    { word: "magnify", phonetic: "/'mægnifar/", meaning: "v.放大、扩大" },
    { word: "maintain", phonetic: "/men'ten/", meaning: "v.保持、坚持认为" },
    { word: "majestic", phonetic: "/mə'dzɛstık/", meaning: "adj.宏伟的、壮观的、华丽的" },
    { word: "major", phonetic: "/'medzǝ/", meaning: "adj.主要的、重要的" },
    { word: "mandatory", phonetic: "/'mændətəri/", meaning: "adj.强制性的、必修的" },
    { word: "manipulate", phonetic: "/mə'nıpjulet/", meaning: "v.操作、处理、控制" },
    { word: "manufacture", phonetic: "/'mænjǝ'fæktə/", meaning: "v.加工、制造 n.制造业" },
    { word: "manuscript", phonetic: "/'mænjuskript/", meaning: "adj.手写的 n.手稿、原稿" },
    { word: "margin", phonetic: "/'mardzən/", meaning: "n.边缘" },
    { word: "marine", phonetic: "/mə'rin/", meaning: "adj.海洋的" },
    { word: "marvel", phonetic: "/'marvl/", meaning: "v.对......感到惊讶 n.令人惊奇的事物" },
    { word: "massive", phonetic: "/'mæsıv/", meaning: "adj.巨大的、大量的" },
    { word: "mobilize", phonetic: "/'mobəlaız/", meaning: "v.调动、动员" },
    { word: "modest", phonetic: "/'madıst/", meaning: "adj.谦虚的、适度的" },
    { word: "monarch", phonetic: "/'manə-k/", meaning: "n.君主、最高统治者" },
    { word: "monitor", phonetic: "/'mɔnıtə/", meaning: "v.监控、监测 n.监视器、显示屏" },
    { word: "monopoly", phonetic: "/mə'napəli/", meaning: "n.垄断" },
    { word: "motivate", phonetic: "/'motǝ'vet/", meaning: "v.激发、驱使" },
    { word: "multiply", phonetic: "/'maltıplar/", meaning: "v.乘、大大增加" },
    { word: "mutually", phonetic: "/'mjutſuǝl/", meaning: "adv.相互地、共同地" },

    // --- 字母 N 开头 ---
    { word: "nasty", phonetic: "/'næsti/", meaning: "adj.肮脏的、令人厌恶的、严重的" },
    { word: "native", phonetic: "/'netiv/", meaning: "adj.天生的、天然的、本国的、本地的" },
    { word: "negative", phonetic: "/'negǝtiv/", meaning: "adj.负面的、否定的" },
    { word: "neglect", phonetic: "/nı'glɛkt/", meaning: "v.疏忽、忽视" },
    { word: "negotiate", phonetic: "/nr'gofiet/", meaning: "v.协商、谈判" },
    { word: "nightmare", phonetic: "/'nart'mer/", meaning: "n.恶梦、噩梦" },
    { word: "nonsense", phonetic: "/'nansens/", meaning: "adj.荒谬的 n.胡说" },
    { word: "normal", phonetic: "/'norml/", meaning: "adj.正常的、标准的" },
    { word: "notably", phonetic: "/'notəbli/", meaning: "adv.明显地、尤其地" },
    { word: "noteworthy", phonetic: "/'notwði/", meaning: "adj.值得注意的、显著的" },
    { word: "novel", phonetic: "/'na:vl/", meaning: "adj.新的、新颖的 n.小说" },
    { word: "nurture", phonetic: "/'ns tsə/", meaning: "v/n.培养、培育、养育" },

    // --- 字母 O 开头 ---
    { word: "object", phonetic: "/'abdzekt/", meaning: "v.反对、拒绝 n.物体、对象、目标" },
    { word: "oblige", phonetic: "/ə'blaıdz/", meaning: "v.强制、强迫" },
    { word: "obscure", phonetic: "/əb'skjur/", meaning: "adj.模糊的、不清楚的" },
    { word: "obsess", phonetic: "/əb'ses/", meaning: "v.使着迷" },
    { word: "obstruct", phonetic: "/ǝb'strakt/", meaning: "v.阻碍、妨碍" },
    { word: "odds", phonetic: "/adz/", meaning: "n.几率、胜算" },
    { word: "official", phonetic: "/ə'fisəl/", meaning: "adj.官方的、正式的 n.官员" },
    { word: "omission", phonetic: "/ə'mışən/", meaning: "n.遗漏" },
    { word: "opponent", phonetic: "/ə'ponənt/", meaning: "adj.敌对的、对立的 n.对手、反对者" },
    { word: "oppose", phonetic: "/ə'poz/", meaning: "v.反对" },
    { word: "oppressive", phonetic: "/ə'presiv/", meaning: "adj.压迫的、压抑的" },
    { word: "optimistic", phonetic: "/,aptı'mıstık/", meaning: "adj.乐观的" },
    { word: "option", phonetic: "/'apsən/", meaning: "n.选项、期权" },
    { word: "organism", phonetic: "/'ərgənızəm/", meaning: "n.生物体、有机体" },
    { word: "organization", phonetic: "/,ərgənə'zesən/", meaning: "n.组织、机构" },
    { word: "original", phonetic: "/ə'rıdzənl/", meaning: "adj.起初的、原始的" },
    { word: "ornament", phonetic: "/'ərnəmənt/", meaning: "n.装饰(物)" },
    { word: "overshadow", phonetic: "/'ovo'ſædo/", meaning: "v.给......蒙上阴影、遮盖" },
    { word: "overturn", phonetic: "/'ovətən/", meaning: "v/n.推翻、打翻、翻倒" },
    { word: "overwhelming", phonetic: "/,ovǝ'welmin/", meaning: "adj.压倒性的、绝大部分的" },

    // --- 字母 P 开头 (部分) ---
    { word: "panel", phonetic: "/'pænl/", meaning: "n.专家组、仪表盘" },
    { word: "panic", phonetic: "/'pænık/", meaning: "adj.恐慌的 n.恐慌" },
    { word: "paradox", phonetic: "/'pærədaks/", meaning: "n.悖论、矛盾" },
    { word: "parallel", phonetic: "/'pærəlɛl/", meaning: "adj.平行的、类似的 n.平行线、类似的事情" },
    { word: "paralysis", phonetic: "/pə'ræləsıs/", meaning: "n.麻痹、瘫痪" },
    { word: "partial", phonetic: "/'parfəl/", meaning: "adj.局部的、偏袒的" },
    { word: "participate", phonetic: "/par'tısə'peit/", meaning: "v.参加、参与" },
    { word: "passionate", phonetic: "/'pæsənət/", meaning: "adj.热情的、易怒的" },
    { word: "patent", phonetic: "/'pætnt/", meaning: "v.授予/取得专利 n.专利" },
    { word: "peak", phonetic: "/pik/", meaning: "n.顶峰" },
      // --- 字母 P 剩余部分 ---
    { word: "peer", phonetic: "/pır/", meaning: "v.凝视、盯着 n.同辈、同行" },
    { word: "penalty", phonetic: "/'penəlti/", meaning: "n.处罚、惩罚" },
    { word: "pension", phonetic: "/'pensən/", meaning: "n.津贴、退休金" },
    { word: "perceive", phonetic: "/pə 'siv/", meaning: "v.感知、察觉" },
    { word: "perish", phonetic: "/'periʃ/", meaning: "v.死亡、消亡" },
    { word: "permanent", phonetic: "/'pə-mənənt/", meaning: "adj.永久的、永恒的" },
    { word: "permissible", phonetic: "/pə-'mısəbl/", meaning: "adj.允许的" },
    { word: "perpetuate", phonetic: "/po'petsuet/", meaning: "v.持续、使长期存在" },
    { word: "perplexed", phonetic: "/po'plekst/", meaning: "adj.困惑的" },
    { word: "persistent", phonetic: "/pə'zıstənt/", meaning: "adj.坚持的、持续的" },
    { word: "perspective", phonetic: "/pa'spektiv/", meaning: "n.视角、观点" },
    { word: "pervasive", phonetic: "/pa'vesiv/", meaning: "adj.普遍的、流行的" },
    { word: "pessimistic", phonetic: "/,pesı'mıstık/", meaning: "adj.悲观的" },
    { word: "philosophy", phonetic: "/fə'lasəfi/", meaning: "n.哲学" },
    { word: "phony", phonetic: "/'foni/", meaning: "adj.假的、虚伪的" },
    { word: "physical", phonetic: "/'fızıkl/", meaning: "adj.身体的、生理的、实体的" },
    { word: "plead", phonetic: "/plid/", meaning: "v.请求、恳求" },
    { word: "polarize", phonetic: "/'polə'raız/", meaning: "v.(使)两极分化" },
    { word: "ponder", phonetic: "/'panda-/", meaning: "v.仔细考虑、深思" },
    { word: "popularity", phonetic: "/,papju'lærəti/", meaning: "n.普及、流行" },
    { word: "portray", phonetic: "/por'tre/", meaning: "v.描述、描绘" },
    { word: "possession", phonetic: "/pə'zəsən/", meaning: "n.财产、所有物" },
    { word: "potential", phonetic: "/pǝ'tenʃl/", meaning: "adj.潜在的、可能的 n.潜能、可能" },
    { word: "precede", phonetic: "/prr'sid/", meaning: "v.在......之前、高于" },
    { word: "precious", phonetic: "/'presǝs/", meaning: "adj.珍贵的、宝贵的" },
    { word: "precisely", phonetic: "/prr'saısli/", meaning: "adv.准确地、恰恰是" },
    { word: "predecessor", phonetic: "/'predǝsesə/", meaning: "n.前任、前辈" },
    { word: "predict", phonetic: "/prı'dıkt/", meaning: "v.预言、预知" },
    { word: "preference", phonetic: "/'prefrəns/", meaning: "n.喜好、偏好" },
    { word: "prejudice", phonetic: "/'predzǝdıs/", meaning: "n.偏见" },
    { word: "preliminary", phonetic: "/prı'lımıneri/", meaning: "adj.初步的、预备的" },
    { word: "premise", phonetic: "/'premis/", meaning: "n.前提" },
    { word: "prescribe", phonetic: "/pri'skraıb/", meaning: "v.开药、开处方" },
    { word: "preserve", phonetic: "/prí'z3-v/", meaning: "v.保存、保持" },
    { word: "pressure", phonetic: "/'preſo/", meaning: "n.压力" },
    { word: "prestige", phonetic: "/pre'stid3/", meaning: "n.声望、声誉" },
    { word: "presumptively", phonetic: "/pri'zamptıvli/", meaning: "adv.假定地、推测地" },
    { word: "prevailing", phonetic: "/pri'velŋ/", meaning: "adj.流行的、现行的" },
    { word: "prevent", phonetic: "/pri'vent/", meaning: "v.阻止、防止" },
    { word: "previous", phonetic: "/'priviǝs/", meaning: "adj.之前的" },
    { word: "primary", phonetic: "/'prarmeri/", meaning: "adj.主要的、基本的、初级的" },
    { word: "principle", phonetic: "/'prinsəpl/", meaning: "n.原理、原则" },
    { word: "prior", phonetic: "/'praiə/", meaning: "adj.先前的" },
    { word: "professional", phonetic: "/prǝ'fɛsənl/", meaning: "adj.专业的、职业的" },
    { word: "proficient", phonetic: "/prǝ'fıfnt/", meaning: "adj.熟练的、精通的" },
    { word: "profit", phonetic: "/'prafit/", meaning: "v.获利、受益 n.利益、利润" },
    { word: "profound", phonetic: "/prǝ'faund/", meaning: "adj.深刻的、深远的" },
    { word: "progress", phonetic: "/'pragres/", meaning: "v/n.进步、发展" },
    { word: "prohibition", phonetic: "/,proə'bısən/", meaning: "n.禁止、禁令" },
    { word: "prominent", phonetic: "/'pramınənt/", meaning: "adj.显著的、杰出的" },
    { word: "promising", phonetic: "/'pramısın/", meaning: "adj.有希望的、好的" },
    { word: "promote", phonetic: "/prǝ'mot/", meaning: "v.促进、推广" },
    { word: "prompt", phonetic: "/prampt/", meaning: "adj.敏捷的、迅速的" },
    { word: "prone", phonetic: "/pron/", meaning: "adj.易于......的、倾向于......的" },
    { word: "pronounced", phonetic: "/prǝ'naonst/", meaning: "adj.明显的、显著的" },
    { word: "proper", phonetic: "/'prapa-/", meaning: "adj.合适的、恰当的" },
    { word: "property", phonetic: "/'prapo-ti/", meaning: "n.资产、财产" },
    { word: "propose", phonetic: "/prǝ'poz/", meaning: "v.计划、建议" },
    { word: "prospect", phonetic: "/'praspekt/", meaning: "n.前途、前景" },
    { word: "prosperity", phonetic: "/pra'sperəti/", meaning: "n.繁荣" },
    { word: "protest", phonetic: "/prǝ'test/", meaning: "v/n.抗议" },
    { word: "provide", phonetic: "/prǝ'vaid/", meaning: "v.提供、供应" },
    { word: "provoke", phonetic: "/prǝ'vok/", meaning: "v.激起、引起" },
    { word: "prudent", phonetic: "/'prodnt/", meaning: "adj.谨慎的" },
    { word: "psychology", phonetic: "/sar'kalǝdzi/", meaning: "n.心理(学)" },
    { word: "publication", phonetic: "/,pablı'kesən/", meaning: "n.出版(物)" },
    { word: "purchase", phonetic: "/'p3-tsǝs/", meaning: "v/n.购买" },
    { word: "pursuit", phonetic: "/po'sut/", meaning: "n.追求、职业" },

    // --- 字母 Q & R 开头 ---
    { word: "radical", phonetic: "/'rædıkl/", meaning: "adj.根本的、激进的" },
    { word: "random", phonetic: "/'rændəm/", meaning: "adj.随机的、随便的" },
    { word: "rarely", phonetic: "/'rerli/", meaning: "adv.很少地、罕有地" },
    { word: "readily", phonetic: "/'redili/", meaning: "adv.乐意地" },
    { word: "realm", phonetic: "/relm/", meaning: "n.领域、范围" },
    { word: "reap", phonetic: "/ri:p/", meaning: "v.收获、收割" },
    { word: "reasonable", phonetic: "/'riznəbl/", meaning: "adj.合理的" },
    { word: "recessing", phonetic: "/ri'sesin/", meaning: "n.衰退(期)、萧条(期)" },
    { word: "recipient", phonetic: "/ri'sıpıənt/", meaning: "n.接受者、获得者" },
    { word: "recitation", phonetic: "/,resı'tesən/", meaning: "n.背诵、朗诵" },
    { word: "recklessly", phonetic: "/'reklısli/", meaning: "adv.鲁莽地、不计后果地" },
    { word: "recognize", phonetic: "/'rɛkəg, naız/", meaning: "v.认出、识别" },
    { word: "recommend", phonetic: "/'rɛkə'mend/", meaning: "v.推荐、建议" },
    { word: "recovery", phonetic: "/rı'kavəri/", meaning: "n.恢复、复苏" },
    { word: "recruit", phonetic: "/ri'krut/", meaning: "v.涉及、提到 (注:常考招募、吸收)" },
    { word: "reflect", phonetic: "/ri'flekt/", meaning: "v.反射、反映" },
    { word: "reform", phonetic: "/rı'form/", meaning: "v/n.改革" },
    { word: "refutation", phonetic: "/,refju'teſən/", meaning: "n.反驳、驳斥" },
    { word: "regime", phonetic: "/re'zim/", meaning: "n.政权、政治制度" },
    { word: "region", phonetic: "/'ridzən/", meaning: "n.地区、区域" },
    { word: "renovation", phonetic: "/,renǝ've∫ən/", meaning: "n.整修、翻新" },
    { word: "represent", phonetic: "/,repri'zent/", meaning: "v.代表、表现" },
    { word: "reproducibility", phonetic: "/rıprə,djusə'bılıtı/", meaning: "n.重现性、再生性" },
    { word: "reputation", phonetic: "/,repju'teſən/", meaning: "n.名声、名誉" },
    { word: "require", phonetic: "/ri'kwaır/", meaning: "v.需要、要求" },
    { word: "resent", phonetic: "/ri'zent/", meaning: "v.厌恶、对......感到不满" },
    { word: "resident", phonetic: "/'rezıdənt/", meaning: "n.居民" },
    { word: "resistant", phonetic: "/rı'zıstənt/", meaning: "adj.抵制的、抗拒的" },
    { word: "respect", phonetic: "/ri'spekt/", meaning: "v.尊敬、尊重 n.尊敬、方面" },
    { word: "responsible", phonetic: "/ri'spansəbəl/", meaning: "adj.负责的、有责任的" },
    { word: "restore", phonetic: "/ri'stər/", meaning: "v.修复、恢复、(使)复原" },
    { word: "resume", phonetic: "/ri'zju:m/", meaning: "v.恢复、重新开始 n.简历" },
    { word: "retail", phonetic: "/'ritel/", meaning: "adj.零售的 v/n.零售" },
    { word: "retain", phonetic: "/rı'ten/", meaning: "v.保持、保留" },
    { word: "retreat", phonetic: "/rr'trit/", meaning: "v.后退、衰退 n.后退、衰退" },
    { word: "retrospection", phonetic: "/,retrǝ'spekſǝn/", meaning: "n.回忆、反思" },
    { word: "reveal", phonetic: "/rr'vil/", meaning: "v.揭露、表明" },
    { word: "revenue", phonetic: "/'revənu/", meaning: "n.收入、收益" },
    { word: "reverse", phonetic: "/ri'v3-s/", meaning: "v.颠倒、扭转、(使)转变" },
    { word: "review", phonetic: "/ri'vju/", meaning: "v/n.回顾、审核" },
    { word: "revival", phonetic: "/ri'vaıvl/", meaning: "n.复活、复兴、苏醒" },
    { word: "revolutionary", phonetic: "/'revə'lusə'neri/", meaning: "adj.革命的、革命性的" },
    { word: "righteous", phonetic: "/'raitſəs/", meaning: "adj.公正的、正义的" },
    { word: "rigid", phonetic: "/'rıdzıd/", meaning: "adj.过于严格的、僵化的" },
    { word: "rigorous", phonetic: "/'rıgərəs/", meaning: "adj.严格的、枯燥的" },
    { word: "ritual", phonetic: "/'rıtfuǝl/", meaning: "n.仪式、习惯" },
    { word: "rival", phonetic: "/'raivl/", meaning: "n.竞争者、对手" },
    { word: "robust", phonetic: "/ro'bast/", meaning: "adj.健壮的、强有力的" },
    { word: "rough", phonetic: "/raf/", meaning: "adj.粗糙的、大致的" },
    { word: "routine", phonetic: "/ro'tin/", meaning: "adj.日常的、常规的 n.常规、惯例" },
      // --- 字母 S 开头 ---
    { word: "satisfy", phonetic: "/'sætısfaı/", meaning: "v.满足、使满意" },
    { word: "saturate", phonetic: "/'sætʃərıt/", meaning: "v.浸透、使饱和" },
    { word: "scapegoat", phonetic: "/'skepgot/", meaning: "n.替罪羊" },
    { word: "scary", phonetic: "/'skeri/", meaning: "adj.可怕的" },
    { word: "scorn", phonetic: "/skɔrn/", meaning: "v/n.轻蔑、鄙视" },
    { word: "screen", phonetic: "/skrin/", meaning: "v.检查、审查 n.屏幕" },
    { word: "scrutinize", phonetic: "/'skrutənaız/", meaning: "v.仔细察看、详细检查" },
    { word: "section", phonetic: "/'sɛkʃən/", meaning: "n.部分、阶层" },
    { word: "secure", phonetic: "/sə'kjʊr/", meaning: "adj.安全的;无忧的 v.保护、得到" },
    { word: "senior", phonetic: "/'siniɚ/", meaning: "adj.年长的、高级的 n.大四学生" },
    { word: "sensitive", phonetic: "/'sɛnsətɪv/", meaning: "adj.敏感的" },
    { word: "sentiment", phonetic: "/'sɛntɪmənt/", meaning: "n.感情、情绪" },
    { word: "separate", phonetic: "/'sɛpə,ret/", meaning: "adj.单独的、分开的 v.分开、使分离" },
    { word: "series", phonetic: "/'sɪriz/", meaning: "n.系列(节目)、丛书" },
    { word: "severe", phonetic: "/sə'vɪr/", meaning: "adj.严重的、严峻的、严厉的" },
    { word: "shed", phonetic: "/ʃɛd/", meaning: "v.脱落、流出" },
    { word: "shield", phonetic: "/ʃild/", meaning: "v.遮挡、保护 n.盾牌" },
    { word: "shift", phonetic: "/ʃɪft/", meaning: "v/n.转移、转变" },
    { word: "shrinking", phonetic: "/'ʃrɪŋkɪŋ/", meaning: "adj.收缩的、萎缩的 n.收缩、萎缩" },
    { word: "signature", phonetic: "/'sɪgnətʃɚ/", meaning: "n.签名" },
    { word: "significant", phonetic: "/sɪg'nɪfɪkənt/", meaning: "adj.重要的、意义重大的" },
    { word: "skip", phonetic: "/skɪp/", meaning: "v/n.跳跃、跳过、跳读" },
    { word: "slacking", phonetic: "/'slækɪŋ/", meaning: "adj.懒惰的、懈怠的" },
    { word: "slim", phonetic: "/slɪm/", meaning: "adj.苗条的、薄的" },
    { word: "sole", phonetic: "/sol/", meaning: "adj.单独的、唯一的" },
    { word: "sophisticated", phonetic: "/sə'fɪstɪkeɪtɪd/", meaning: "adj.复杂的、精致的、老练的" },
    { word: "species", phonetic: "/'spiʃiz/", meaning: "n.种类、物种" },
    { word: "split", phonetic: "/splɪt/", meaning: "v.分解、分开、使分离" },
    { word: "sponsor", phonetic: "/'spɑnsɚ/", meaning: "v.赞助、发起 n.赞助商" },
    { word: "spontaneity", phonetic: "/ˌspɑntə'neəti/", meaning: "n.自然流露、即兴发挥" },
    { word: "spread", phonetic: "/sprɛd/", meaning: "v/n.传播、分布、伸展" },
    { word: "squeeze", phonetic: "/skwiz/", meaning: "v.挤压、榨取" },
    { word: "stable", phonetic: "/'stebl/", meaning: "adj.稳定的、稳固的" },
    { word: "stagnation", phonetic: "/stæg'neʃən/", meaning: "n.停滞" },
    { word: "statement", phonetic: "/'stetmənt/", meaning: "n.陈述、报表" },
    { word: "steer", phonetic: "/stɪr/", meaning: "v.驾驶、引导" },
    { word: "stem", phonetic: "/stɛm/", meaning: "v.起源 n.茎、干" },
    { word: "stick", phonetic: "/stɪk/", meaning: "v.刺、粘住、坚持 n.棍子" },
    { word: "straight", phonetic: "/stret/", meaning: "adj/adv.笔直的/地、直接的/地" },
    { word: "strain", phonetic: "/stren/", meaning: "v.拉紧 n.张力、压力" },
    { word: "strategy", phonetic: "/'strætədʒi/", meaning: "n.战略、策略" },
    { word: "stress", phonetic: "/strɛs/", meaning: "v.强调 n.压力、重点" },
    { word: "strict", phonetic: "/strɪkt/", meaning: "adj.严格的、严谨的" },
    { word: "striking", phonetic: "/'straɪkɪŋ/", meaning: "adj.惊人的、显著的、突出的" },
    { word: "strive", phonetic: "/straɪv/", meaning: "v.努力、争取" },
    { word: "subject", phonetic: "/'sʌbdʒɪkt/", meaning: "v.(使)遭受 n.主题、实验对象" },
    { word: "submit", phonetic: "/səb'mɪt/", meaning: "v.提交、(使)服从" },
    { word: "subscribe", phonetic: "/səb'skraɪb/", meaning: "v.签署、赞同、订阅" },
    { word: "subsequent", phonetic: "/'sʌbsɪkwənt/", meaning: "adj.随后的、后来的" },
    { word: "subsidize", phonetic: "/'sʌbsə'daɪz/", meaning: "v.资助、补贴" },
    { word: "substantial", phonetic: "/səb'stænʃəl/", meaning: "adj.大量的、实质的" },
    { word: "substitute", phonetic: "/'sʌbstɪtut/", meaning: "v.替代 n.替代(品)" },
    { word: "subtle", phonetic: "/'sʌtl/", meaning: "adj.不明显的、不易察觉的、微妙的" },
    { word: "succeed", phonetic: "/sək'sid/", meaning: "v.成功、继承" },
    { word: "suffer", phonetic: "/'sʌfɚ/", meaning: "v.遭受、经受" },
    { word: "suicide", phonetic: "/'suɪsaɪd/", meaning: "v.自杀 n.自杀(者)" },
    { word: "suitable", phonetic: "/'sutəbl/", meaning: "adj.合适的、适当的、恰当的" },
    { word: "summit", phonetic: "/'sʌmɪt/", meaning: "n.顶点、顶峰、最高级会议" },
    { word: "superb", phonetic: "/su:'pɜrb/", meaning: "adj.极好的" },
    { word: "superior", phonetic: "/su'pɪriɚ/", meaning: "adj.比...好的、出众的" },
    { word: "supervision", phonetic: "/ˌsupɚ'vɪʒən/", meaning: "n.监督、管理" },
    { word: "supplement", phonetic: "/'sʌpləmənt/", meaning: "v.补充 n.补充、增刊" },
    { word: "suppose", phonetic: "/sə'poz/", meaning: "v.假设、猜想" },
    { word: "surgery", phonetic: "/'sɜrdʒəri/", meaning: "n.外科、手术" },
    { word: "survive", phonetic: "/sɚ'vaɪv/", meaning: "v.幸存、存留" },
    { word: "suspect", phonetic: "/sə'spɛkt/", meaning: "v.怀疑、猜想 n.嫌疑犯" },
    { word: "suspend", phonetic: "/sə'spɛnd/", meaning: "v.悬挂、暂停、推迟" },
    { word: "sustain", phonetic: "/sə'sten/", meaning: "v.保持、维持、支撑" },
    { word: "swamp", phonetic: "/swɑmp/", meaning: "v.淹没、(使)陷入困境 n.沼泽" },
    { word: "swing", phonetic: "/swɪŋ/", meaning: "v/n.摇摆、波动" },
    { word: "switch", phonetic: "/swɪtʃ/", meaning: "v.转移、转换 n.开关" },
    { word: "symbolic", phonetic: "/sɪm'bɑlɪk/", meaning: "adj.象征的、符号的" },
    { word: "sympathy", phonetic: "/'sɪmpəθi/", meaning: "n.同情" },

    // --- 字母 T 开头 ---
    { word: "temper", phonetic: "/'tɛmpɚ/", meaning: "v.调和、控制 n.脾气、性情" },
    { word: "temporary", phonetic: "/'tɛmpərɛri/", meaning: "adj.暂时的、临时的" },
    { word: "tempt", phonetic: "/tɛmpt/", meaning: "v.引诱、诱使、吸引" },
    { word: "terminal", phonetic: "/'tɜrmɪnl/", meaning: "adj.终点的、晚期的 n.终端(机)" },
    { word: "terrify", phonetic: "/'tɛrəˌfaɪ/", meaning: "v.恐吓、使害怕" },
    { word: "testify", phonetic: "/'tɛstɪfaɪ/", meaning: "v.证实、作证" },
    { word: "thorny", phonetic: "/'θɔrni/", meaning: "adj.棘手的、麻烦的" },
    { word: "threaten", phonetic: "/'θrɛtn/", meaning: "v.威胁" },
    { word: "thrive", phonetic: "/θraɪv/", meaning: "v.繁荣、盛行" },
    { word: "tolerate", phonetic: "/'tɑləret/", meaning: "v.忍受、容忍" },
    { word: "toxic", phonetic: "/'tɑksɪk/", meaning: "adj.有毒的" },
    { word: "trace", phonetic: "/tres/", meaning: "v.追踪、查出 n.痕迹" },
    { word: "track", phonetic: "/træk/", meaning: "v.跟踪、追踪 n.轨道、踪迹" },
    { word: "trait", phonetic: "/tret/", meaning: "n.特征、特点" },
    { word: "transaction", phonetic: "/træn'zækʃən/", meaning: "n.交易、买卖、业务" },
    { word: "transcend", phonetic: "/træn'sɛnd/", meaning: "v.超越、胜过" },
    { word: "transfer", phonetic: "/træns'fɜ/", meaning: "v.转移、转让、调动" },
    { word: "transform", phonetic: "/træns'fɔrm/", meaning: "v.改变、改造、转化" },
    { word: "transient", phonetic: "/'trænʒənt/", meaning: "adj.短暂的、转瞬即逝的" },
    { word: "transmit", phonetic: "/træns'mɪt/", meaning: "v.传输、发射、传播" },
    { word: "transparent", phonetic: "/træns'pærənt/", meaning: "adj.透明的、显然的" },
    { word: "treasure", phonetic: "/'trɛʒɚ/", meaning: "v.珍视、珍惜 n.财富、珍宝" },
    { word: "trend", phonetic: "/trɛnd/", meaning: "n.趋势、倾向" },
    { word: "trigger", phonetic: "/'trɪgɚ/", meaning: "v.触发、引起 n.扳机" },
    { word: "trivial", phonetic: "/'trɪviəl/", meaning: "adj.琐碎的、微不足道的" },
    { word: "turbulent", phonetic: "/'tɜrbjələnt/", meaning: "adj.动荡的、混乱的" },

    // --- 字母 U 开头 ---
    { word: "ultimate", phonetic: "/'ʌltəmət/", meaning: "adj.最终的、极点的" },
    { word: "unanimous", phonetic: "/ju'nænəməs/", meaning: "adj.全体一致的、一致同意的" },
    { word: "unbiased", phonetic: "/ʌn'baɪəst/", meaning: "adj.公正的、无偏见的" },
    { word: "uncover", phonetic: "/ʌn'kʌvɚ/", meaning: "v.揭露、发现" },
    { word: "underestimate", phonetic: "/ˌʌndɚ'ɛstəmət/", meaning: "v.低估、看轻" },
    { word: "undergo", phonetic: "/ˌʌndɚ'go/", meaning: "v.经历、经受" },
    { word: "undermine", phonetic: "/ˌʌndɚ'maɪn/", meaning: "v.暗中破坏、逐渐削弱" },
    { word: "unprecedented", phonetic: "/ʌn'prɛsɪdɛntɪd/", meaning: "adj.前所未有的、史无前例的" },
    { word: "unpredictable", phonetic: "/ˌʌnprɪ'dɪktəbl/", meaning: "adj.不可预测的" },
    { word: "upgrade", phonetic: "/ʌp'gred/", meaning: "v.升级、提升" },
    { word: "uphold", phonetic: "/ʌp'hold/", meaning: "v.支持、维护" },
    { word: "urban", phonetic: "/'ɜrbən/", meaning: "adj.城市的" },
    { word: "urge", phonetic: "/ɜrdʒ/", meaning: "v.推动、驱使 n.欲望、要求" },
    { word: "utility", phonetic: "/ju'tɪləti/", meaning: "n.功用、效用" },

    // --- 字母 V, W, Y, Z 开头 ---
    { word: "vacuum", phonetic: "/'vækjʊəm/", meaning: "v.(用吸尘器)清扫 n.真空" },
    { word: "vague", phonetic: "/veg/", meaning: "adj.模糊的、含糊的" },
    { word: "vain", phonetic: "/ven/", meaning: "adj.自负的、徒劳的" },
    { word: "valid", phonetic: "/'vælɪd/", meaning: "adj.有效的、正当的" },
    { word: "vanish", phonetic: "/'vænɪʃ/", meaning: "v.消失" },
    { word: "vanity", phonetic: "/'vænəti/", meaning: "n.虚荣" },
    { word: "various", phonetic: "/'vɛriəs/", meaning: "adj.各种各样的" },
    { word: "verbal", phonetic: "/'vɜrbl/", meaning: "adj.口头的、语言的、文字的" },
    { word: "verdict", phonetic: "/'vɜrdɪkt/", meaning: "n.结论、判决" },
    { word: "verify", phonetic: "/'vɛrɪfaɪ/", meaning: "v.证实、核实" },
    { word: "viable", phonetic: "/'vaɪəbl/", meaning: "adj.可行的" },
    { word: "vibrant", phonetic: "/'vaɪbrənt/", meaning: "adj.充满活力的" },
    { word: "victory", phonetic: "/'vɪktəri/", meaning: "n.胜利" },
    { word: "vigorously", phonetic: "/'vɪgərəsli/", meaning: "adv.精力充沛地、强烈地" },
    { word: "violate", phonetic: "/'vaɪəlet/", meaning: "v.违反、侵犯" },
    { word: "virtually", phonetic: "/'vɜrtʃʊəli/", meaning: "adv.几乎、事实上" },
    { word: "visible", phonetic: "/'vɪzəbl/", meaning: "adj.看得见的、明显的" },
    { word: "vision", phonetic: "/'vɪʒən/", meaning: "n.视力、憧憬" },
    { word: "visualize", phonetic: "/'vɪʒʊəlaɪz/", meaning: "v.想像、(使)形象化" },
    { word: "vital", phonetic: "/'vaɪtl/", meaning: "adj.至关重要的、生死攸关的" },
    { word: "vivid", phonetic: "/'vɪvɪd/", meaning: "adj.生动的、逼真的" },
    { word: "vocation", phonetic: "/vo'keʃən/", meaning: "n.职业" },
    { word: "withdraw", phonetic: "/wɪð'drɔ/", meaning: "v.撤销、收回、提取" },
    { word: "withstand", phonetic: "/wɪð'stænd/", meaning: "v.承受、抵挡" },
    { word: "worship", phonetic: "/'wɜrʃɪp/", meaning: "v/n.敬奉、崇拜" },
    { word: "yield", phonetic: "/jild/", meaning: "v.生产、产生、屈服 n.产量、收益" },
    { word: "zone", phonetic: "/zon/", meaning: "n.地区、地带" }
];

// ==========================================
// 2. 页面导航与全局控制
// ==========================================
function switchMode(modeId, btnElement) {
    // 更新按钮高亮状态
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    // 切换显示的板块
    document.querySelectorAll('.mode-section').forEach(section => section.classList.remove('active'));
    document.getElementById(modeId + '-section').classList.add('active');

    // 每次切换到对应模式时，初始化该模式的状态
    if (modeId === 'flashcard') updateCard();
    if (modeId === 'quiz') loadQuestion();
    if (modeId === 'dictation') initDictation();
}


// ==========================================
// 3. 模式一：翻转记忆逻辑
// ==========================================
let currentCardIndex = 0;

function updateCard() {
    const currentWord = wordList[currentCardIndex];
    document.getElementById('word-en').innerText = currentWord.word;
    document.getElementById('word-phonetic').innerText = currentWord.phonetic;
    document.getElementById('word-en-back').innerText = currentWord.word;
    document.getElementById('word-zh').innerText = currentWord.meaning;
    document.getElementById('progress-text').innerText = `进度: ${currentCardIndex + 1} / ${wordList.length}`;
    document.getElementById('flashcard').classList.remove('is-flipped');
}

function flipCard() { 
    document.getElementById('flashcard').classList.toggle('is-flipped'); 
}

function nextWord() { 
    currentCardIndex = (currentCardIndex + 1) % wordList.length; 
    updateCard(); 
}

function prevWord() { 
    currentCardIndex = (currentCardIndex - 1 + wordList.length) % wordList.length; 
    updateCard(); 
}


// ==========================================
// 4. 模式二：单项选择逻辑
// ==========================================
let quizCurrentWord;
let quizScore = 0;

function loadQuestion() {
    document.getElementById('next-q-btn').style.display = 'none';
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    // 从词库随机抽一个词作为题目
    quizCurrentWord = wordList[Math.floor(Math.random() * wordList.length)];
    document.getElementById('q-word').innerText = quizCurrentWord.word;
    document.getElementById('q-phonetic').innerText = quizCurrentWord.phonetic;

    // 随机生成三个干扰项（加正确答案共4个）
    let options = [quizCurrentWord.meaning];
    while (options.length < 4) {
        let randomOption = wordList[Math.floor(Math.random() * wordList.length)].meaning;
        if (!options.includes(randomOption)) options.push(randomOption);
    }
    // 打乱选项顺序
    options.sort(() => Math.random() - 0.5); 

    // 渲染选项按钮
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkQuizAnswer(btn, opt === quizCurrentWord.meaning);
        container.appendChild(btn);
    });
}

function checkQuizAnswer(btn, isCorrect) {
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true); // 答题后禁用点击

    if (isCorrect) {
        btn.classList.add('correct');
        quizScore += 10;
        document.getElementById('score').innerText = quizScore;
    } else {
        btn.classList.add('wrong');
        // 答错时绿底标出正确答案
        allBtns.forEach(b => {
            if (b.innerText === quizCurrentWord.meaning) b.classList.add('correct');
        });
    }
    document.getElementById('next-q-btn').style.display = 'block';
}


// ==========================================
// 5. 模式三：拼写默写逻辑
// ==========================================
let dictationCurrentIndex = 0;

function initDictation() {
    document.getElementById('word-input').value = '';
    document.getElementById('word-input').disabled = false;
    document.getElementById('feedback-msg').innerText = '';
    document.getElementById('correct-answer').style.display = 'none';
    document.getElementById('next-d-btn').style.display = 'none';
    document.getElementById('word-input').focus();
    
    dictationCurrentIndex = Math.floor(Math.random() * wordList.length);
    document.getElementById('target-meaning').innerText = wordList[dictationCurrentIndex].meaning;
}

function checkSpelling() {
    const userInput = document.getElementById('word-input').value.trim().toLowerCase();
    const correctWord = wordList[dictationCurrentIndex].word.toLowerCase();
    const feedback = document.getElementById('feedback-msg');
    const answerDisplay = document.getElementById('correct-answer');

    document.getElementById('word-input').disabled = true; // 锁定输入框

    if (userInput === correctWord) {
        feedback.innerText = "🎉 拼写完全正确！";
        feedback.className = "feedback correct-text";
        answerDisplay.style.display = 'none';
        document.getElementById('next-d-btn').style.display = 'block';
    } else {
        feedback.innerText = "❌ 拼写有误";
        feedback.className = "feedback wrong-text";
        answerDisplay.innerHTML = `正确拼写: <b>${wordList[dictationCurrentIndex].word}</b> <br><span style="font-size:14px; color:#7f8c8d;">${wordList[dictationCurrentIndex].phonetic}</span>`;
        answerDisplay.style.display = 'block';
        document.getElementById('next-d-btn').style.display = 'block';
    }
}

function handleEnter(e) {
    if (e.key === 'Enter') checkSpelling();
}

// 页面加载完成后初始化第一屏数据
window.onload = () => {
    updateCard();
};
