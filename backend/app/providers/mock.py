import re
import random


class MockProvider:
    def __init__(self):
        self.sessions = {}

    def get_session(self, session_id):
        if session_id not in self.sessions:
            self.sessions[session_id] = {
                "name": None,
                "history": [],
            }
        return self.sessions[session_id]

    def generate_reply(self, message, session_id="default"):
        text = message.strip()

        if not text:
            return "你还没有输入消息呢。"

        session = self.get_session(session_id)
        history = session["history"]

        # 询问用户姓名
        if any(word in text for word in [
            "我叫什么",
            "我叫什么名字",
            "我的名字是什么",
            "你还记得我叫什么吗",
        ]):
            if session["name"]:
                reply = f"当然记得，你叫{session['name']}！"
            else:
                reply = "你还没有告诉我你的名字呢。"

        else:
            # 记录用户姓名
            name_match = re.search(
                r"(?:我叫|我的名字是|你可以叫我)"
                r"([\u4e00-\u9fa5A-Za-z0-9_-]{1,20})",
                text
            )

            if name_match:
                session["name"] = name_match.group(1)
                reply = f"记住啦！以后我就叫你{session['name']}。"

            # 弥雅的身份介绍
            elif any(word in text for word in [
                "你是谁",
                "你叫什么",
                "你叫什么名字",
                "你是什么",
                "介绍一下你自己",
            ]):
                reply = (
                    "你好！我叫弥雅（Miya），"
                    "是 Ember AI 的内置 AI 助手。"
                    "我可以帮助你了解和使用 Ember AI，"
                    "指导你配置模型、使用插件和解决常见问题，"
                    "也很乐意陪你聊天。很高兴认识你！"
                )

            # 难过情绪识别
            elif any(word in text for word in [
                "难过", "伤心", "失落", "委屈", "不开心"
            ]):
                reply = (
                    "听起来你现在不太开心。"
                    "愿意的话，可以和我说说发生了什么。"
                )

            # 开心情绪识别
            elif any(word in text for word in [
                "开心", "高兴", "快乐", "太棒了", "好幸福"
            ]):
                reply = (
                    "听起来是件值得开心的事情！"
                    "愿意和我分享一下吗？"
                )

            # 疲惫情绪识别
            elif any(word in text for word in [
                "累了", "疲惫", "好累", "困了"
            ]):
                reply = (
                    "辛苦啦。可以稍微休息一下，"
                    "不用一直逼自己努力。"
                )

            # 生气情绪识别
            elif any(word in text for word in [
                "生气", "愤怒", "烦死了", "气死了"
            ]):
                reply = (
                    "感觉你现在有些生气。"
                    "发生什么事情了？愿意和我说说吗？"
                )

            # 问候
            elif any(word in text for word in [
                "你好", "嗨", "哈喽"
            ]):
                reply = random.choice([
                    "你好呀！今天想聊些什么？",
                    "嗨！我是弥雅，很高兴见到你。",
                    "你好，欢迎回来 Ember AI！",
                ])

            # 感谢
            elif any(word in text for word in [
                "谢谢", "感谢"
            ]):
                reply = "不客气！能帮上忙就好。"

            # 告别
            elif any(word in text for word in [
                "再见", "晚安"
            ]):
                reply = "那就先聊到这里啦，期待下次见面。"

            # 默认回复
            else:
                reply = (
                    "我是弥雅，目前运行在本地模拟模式。"
                    "这类问题我暂时还不太会回答，"
                    "你可以换一种方式告诉我吗？"
                )

        # 保存对话记录
        history.append({
            "user": text,
            "assistant": reply,
        })

        # 暂时保留最近20轮对话
        session["history"] = history[-20:]

        return reply


mock_provider = MockProvider()
