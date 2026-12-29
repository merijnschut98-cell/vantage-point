# resolve conflicts in sw.js SHELL and tests LIVE by union: theirs plus what only ours has
import re,sys
for p in ['sw.js','tests/modelcards.test.js']:
    x=open(p).read()
    def f(m):
        a,b=m[1],m[2]; A=re.findall(r"'([^']+)'",a); B=re.findall(r"'([^']+)'",b)
        extra=[k for k in A if k not in B]; print(p,'added',extra)
        if not extra: return b
        ins=', '.join(f"'{k}'" for k in extra)
        if p=='sw.js': return b.rstrip('\n')+' '+ins+',\n'
        i=b.rindex(']'); return b[:i]+', '+ins+b[i:]
    x=re.sub(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n",f,x,flags=re.S)
    open(p,'w').write(x)
