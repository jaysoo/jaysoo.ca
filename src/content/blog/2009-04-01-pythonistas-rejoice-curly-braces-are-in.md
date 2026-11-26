---
title: "Pythonistas Rejoice! Curly Braces Are In"
pubDate: "2009-04-01T11:09:00Z"
tags: ["python","braces","future"]
---

<p class="well">Update: April Fools :)</p>

<p>Finally, we can do without the annoying "whitespace is signigicant" crap. You can import a new feature called <code>braces</code> from the <code>__future__</code> module. For those who don't know, the <code>__future__</code> module contains new features that are not yet included in the current Python version.</p>
<p>Now, instead of doing this:</p>



```python
def foo():
    # Ugh, I hate whitespace indents
    print 'Hello Braces!'
```



<p>You can do this:</p>



```python
from __future__ import braces
def foo() { print 'Hello Braces!' } # Only one line!!!11!!11
```


